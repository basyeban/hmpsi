import { AuthService } from './auth.service';
import { Role } from '../common/enums/role.enum';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: {
        email: string;
        role?: Role;
    }): Promise<{
        token: string;
        user: {
            id: any;
            email: any;
            fullName: any;
            role: any;
        };
    }>;
    getProfile(req: any): Promise<any>;
}
