"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var FirebaseService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseService = void 0;
const common_1 = require("@nestjs/common");
const admin = require("firebase-admin");
const fs = require("fs");
const path = require("path");
const uuid_1 = require("uuid");
const initial_data_1 = require("./initial-data");
let FirebaseService = FirebaseService_1 = class FirebaseService {
    constructor() {
        this.logger = new common_1.Logger(FirebaseService_1.name);
        this.db = null;
        this.localDb = null;
        this.localFilePath = path.join(process.cwd(), 'data', 'rtdb-store.json');
        this.isFirebaseConnected = false;
    }
    async onModuleInit() {
        this.initDatabase();
    }
    initDatabase() {
        const databaseUrl = process.env.FIREBASE_DATABASE_URL;
        const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
        if (databaseUrl && (serviceAccountJson || process.env.GOOGLE_APPLICATION_CREDENTIALS)) {
            try {
                let credential;
                if (serviceAccountJson) {
                    const parsed = JSON.parse(serviceAccountJson);
                    credential = admin.credential.cert(parsed);
                }
                else {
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
            }
            catch (error) {
                this.logger.warn(`Firebase Admin initialization fallback: ${error.message}. Running local persistent RTDB engine.`);
                this.setupLocalStore();
            }
        }
        else {
            this.logger.log('No FIREBASE_DATABASE_URL configured. Initializing persistent local RTDB engine with seed data.');
            this.setupLocalStore();
        }
    }
    setupLocalStore() {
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
            }
            catch (err) {
                this.logger.error('Failed reading existing RTDB local file, reinitializing with default data');
            }
        }
        this.localDb = JSON.parse(JSON.stringify(initial_data_1.INITIAL_DATABASE));
        this.saveLocalStore();
        this.logger.log('Seeded local RTDB state with authentic HMPSI dataset.');
    }
    saveLocalStore() {
        try {
            fs.writeFileSync(this.localFilePath, JSON.stringify(this.localDb, null, 2), 'utf-8');
        }
        catch (err) {
            this.logger.error(`Error saving local RTDB: ${err.message}`);
        }
    }
    async get(nodePath) {
        if (this.isFirebaseConnected && this.db) {
            const snapshot = await this.db.ref(nodePath).once('value');
            return snapshot.val();
        }
        const segments = nodePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
        let curr = this.localDb;
        for (const seg of segments) {
            if (curr === undefined || curr === null)
                return null;
            curr = curr[seg];
        }
        return curr !== undefined ? JSON.parse(JSON.stringify(curr)) : null;
    }
    async set(nodePath, value) {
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
    async update(nodePath, updates) {
        if (this.isFirebaseConnected && this.db) {
            await this.db.ref(nodePath).update(updates);
            return;
        }
        const existing = (await this.get(nodePath)) || {};
        const merged = { ...existing, ...updates };
        await this.set(nodePath, merged);
    }
    async push(nodePath, value, customId) {
        const id = customId || (0, uuid_1.v4)();
        const itemWithId = { ...value, id };
        if (this.isFirebaseConnected && this.db) {
            await this.db.ref(`${nodePath}/${id}`).set(itemWithId);
            return id;
        }
        await this.set(`${nodePath}/${id}`, itemWithId);
        return id;
    }
    async remove(nodePath) {
        if (this.isFirebaseConnected && this.db) {
            await this.db.ref(nodePath).remove();
            return;
        }
        const segments = nodePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
        if (segments.length === 0)
            return;
        let curr = this.localDb;
        for (let i = 0; i < segments.length - 1; i++) {
            const seg = segments[i];
            if (!curr[seg])
                return;
            curr = curr[seg];
        }
        const lastSeg = segments[segments.length - 1];
        delete curr[lastSeg];
        this.saveLocalStore();
    }
    async logAudit(userId, userName, role, action, module, dataId, summary) {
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
};
exports.FirebaseService = FirebaseService;
exports.FirebaseService = FirebaseService = FirebaseService_1 = __decorate([
    (0, common_1.Injectable)()
], FirebaseService);
//# sourceMappingURL=firebase.service.js.map