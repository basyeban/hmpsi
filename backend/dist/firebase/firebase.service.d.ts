import { OnModuleInit } from '@nestjs/common';
export declare class FirebaseService implements OnModuleInit {
    private readonly logger;
    private db;
    private localDb;
    private localFilePath;
    private isFirebaseConnected;
    onModuleInit(): Promise<void>;
    private initDatabase;
    private setupLocalStore;
    private saveLocalStore;
    get<T = any>(nodePath: string): Promise<T | null>;
    set(nodePath: string, value: any): Promise<void>;
    update(nodePath: string, updates: Record<string, any>): Promise<void>;
    push(nodePath: string, value: any, customId?: string): Promise<string>;
    remove(nodePath: string): Promise<void>;
    logAudit(userId: string, userName: string, role: string, action: string, module: string, dataId: string, summary: string): Promise<void>;
}
