import { FirebaseService } from '../firebase/firebase.service';
import { Role } from '../common/enums/role.enum';
export declare class AuthService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    validateUserToken(authHeader?: string): Promise<any>;
    login(email: string, roleRequested?: Role): Promise<{
        token: string;
        user: {
            id: any;
            email: any;
            fullName: any;
            role: any;
        };
    }>;
}
