import { FirebaseService } from '../firebase/firebase.service';
export declare class StructureService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    findAll(periodId?: string): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(data: any, user: any): Promise<any>;
    update(id: string, data: any, user: any): Promise<any>;
    remove(id: string, user: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
