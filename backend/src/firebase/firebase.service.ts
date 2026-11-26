import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { INITIAL_DATABASE } from './initial-data';

@Injectable()
export class FirebaseService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseService.name);
  private db: admin.database.Database | null = null;
  private localDb: any = null;
  private localFilePath: string = path.join(process.cwd(), 'data', 'rtdb-store.json');
  private isFirebaseConnected = false;

  async onModuleInit() {
    this.initDatabase();
  }

  private initDatabase() {
    const databaseUrl = process.env.FIREBASE_DATABASE_URL;
    const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;

    if (databaseUrl && (serviceAccountJson || process.env.GOOGLE_APPLICATION_CREDENTIALS)) {
      try {
        let credential;
        if (serviceAccountJson) {
          const parsed = JSON.parse(serviceAccountJson);
          credential = admin.credential.cert(parsed);
        } else {
          credential = admin.credential.applicationDefault();
        }

        if (admin.apps.length === 0) {
          admin.initializeApp({
            credential,
            databaseURL: databaseUrl,
          });
        }

        this.db = admin.database();
        this.isFirebaseConnected = true;
        this.logger.log('Connected directly to Firebase Realtime Database');
      } catch (error) {
        this.logger.warn(`Firebase Admin initialization fallback: ${error.message}. Running local persistent RTDB engine.`);
        this.setupLocalStore();
      }
    } else {
      this.logger.log('No FIREBASE_DATABASE_URL configured. Initializing persistent local RTDB engine with seed data.');
      this.setupLocalStore();
    }
  }

  private setupLocalStore() {
    const dataDir = path.dirname(this.localFilePath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    if (fs.existsSync(this.localFilePath)) {
      try {
        const raw = fs.readFileSync(this.localFilePath, 'utf-8');
        this.localDb = JSON.parse(raw);
        this.logger.log('Loaded local RTDB state from disk.');
        return;
      } catch (err) {
        this.logger.error('Failed reading existing RTDB local file, reinitializing with default data');
      }
    }

    this.localDb = JSON.parse(JSON.stringify(INITIAL_DATABASE));
    this.saveLocalStore();
    this.logger.log('Seeded local RTDB state with authentic HMPSI dataset.');
  }

  private saveLocalStore() {
    try {
      fs.writeFileSync(this.localFilePath, JSON.stringify(this.localDb, null, 2), 'utf-8');
    } catch (err) {
      this.logger.error(`Error saving local RTDB: ${err.message}`);
    }
  }

  // --- RTDB Access Methods ---

  async get<T = any>(nodePath: string): Promise<T | null> {
    if (this.isFirebaseConnected && this.db) {
      const snapshot = await this.db.ref(nodePath).once('value');
      return snapshot.val() as T;
    }

    // Traverse localDb
    const segments = nodePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
    let curr = this.localDb;
    for (const seg of segments) {
      if (curr === undefined || curr === null) return null;
      curr = curr[seg];
    }
    return curr !== undefined ? JSON.parse(JSON.stringify(curr)) : null;
  }

  async set(nodePath: string, value: any): Promise<void> {
    if (this.isFirebaseConnected && this.db) {
      await this.db.ref(nodePath).set(value);
      return;
    }

    const segments = nodePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
    let curr = this.localDb;
    for (let i = 0; i < segments.length - 1; i++) {
      const seg = segments[i];
      if (!curr[seg] || typeof curr[seg] !== 'object') {
        curr[seg] = {};
      }
      curr = curr[seg];
    }
    const lastSeg = segments[segments.length - 1];
    curr[lastSeg] = value;
    this.saveLocalStore();
  }

  async update(nodePath: string, updates: Record<string, any>): Promise<void> {
    if (this.isFirebaseConnected && this.db) {
      await this.db.ref(nodePath).update(updates);
      return;
    }

    const existing = (await this.get(nodePath)) || {};
    const merged = { ...existing, ...updates };
    await this.set(nodePath, merged);
  }

  async push(nodePath: string, value: any, customId?: string): Promise<string> {
    const id = customId || uuidv4();
    const itemWithId = { ...value, id };

    if (this.isFirebaseConnected && this.db) {
      await this.db.ref(`${nodePath}/${id}`).set(itemWithId);
      return id;
    }

    await this.set(`${nodePath}/${id}`, itemWithId);
    return id;
  }

  async remove(nodePath: string): Promise<void> {
    if (this.isFirebaseConnected && this.db) {
      await this.db.ref(nodePath).remove();
      return;
    }

    const segments = nodePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
    if (segments.length === 0) return;
    let curr = this.localDb;
    for (let i = 0; i < segments.length - 1; i++) {
      const seg = segments[i];
      if (!curr[seg]) return;
      curr = curr[seg];
    }
    const lastSeg = segments[segments.length - 1];
    delete curr[lastSeg];
    this.saveLocalStore();
  }

  async logAudit(
    userId: string,
    userName: string,
    role: string,
    action: string,
    module: string,
    dataId: string,
    summary: string,
  ): Promise<void> {
    const logItem = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: userId || 'system',
      userName: userName || 'Pengguna',
      role: role || 'UNKNOWN',
      action,
      module,
      dataId,
      timestamp: new Date().toISOString(),
      summary,
    };

    if (this.isFirebaseConnected && this.db) {
      await this.db.ref(`audit_logs/${logItem.id}`).set(logItem);
      return;
    }

    if (!Array.isArray(this.localDb.audit_logs)) {
      this.localDb.audit_logs = [];
    }
    this.localDb.audit_logs.unshift(logItem);
    this.saveLocalStore();
  }
}
