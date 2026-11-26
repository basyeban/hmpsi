import { FirebaseService } from '../firebase/firebase.service';
export declare class CorrespondenceService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    getIncoming(): Promise<any[]>;
    createIncoming(data: any, user: any): Promise<any>;
    updateIncoming(id: string, updates: any, user: any): Promise<any>;
    getOutgoing(): Promise<any[]>;
    generateNextLetterNumber(): string;
    createOutgoing(data: any, user: any): Promise<any>;
    updateOutgoing(id: string, updates: any, user: any): Promise<any>;
}
