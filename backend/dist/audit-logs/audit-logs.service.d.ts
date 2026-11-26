import { FirebaseService } from '../firebase/firebase.service';
export declare class AuditLogsService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    findAll(): Promise<any[]>;
}
