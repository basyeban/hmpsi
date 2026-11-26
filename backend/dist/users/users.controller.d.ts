import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<any[]>;
    updateRole(id: string, role: string, req: any): Promise<any>;
    toggleActive(id: string, req: any): Promise<any>;
}
