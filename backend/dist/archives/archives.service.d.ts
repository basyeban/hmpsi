import { FirebaseService } from '../firebase/firebase.service';
export declare class ArchivesService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    findAll(periodId?: string): Promise<any[]>;
    create(data: any, user: any): Promise<any>;
}
