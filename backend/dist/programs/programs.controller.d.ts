import { ProgramsService } from './programs.service';
export declare class ProgramsController {
    private readonly programsService;
    constructor(programsService: ProgramsService);
    findAll(periodId?: string, status?: string, isPublic?: string): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<any>;
    update(id: string, body: any, req: any): Promise<any>;
    remove(id: string, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
