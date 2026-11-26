import { FirebaseService } from '../firebase/firebase.service';
export declare class ProgramsService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    findAll(query?: {
        periodId?: string;
        status?: string;
        isPublicOnly?: boolean;
    }): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(data: any, user: any): Promise<any>;
    update(id: string, updates: any, user: any): Promise<any>;
    remove(id: string, user: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
