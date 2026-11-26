import { FirebaseService } from '../firebase/firebase.service';
export declare class UsersService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    updateUserRole(id: string, role: string, userActing: any): Promise<any>;
    toggleActive(id: string, userActing: any): Promise<any>;
}
