import { StructureService } from './structure.service';
export declare class StructureController {
    private readonly structureService;
    constructor(structureService: StructureService);
    findAll(periodId?: string): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<any>;
    update(id: string, body: any, req: any): Promise<any>;
    remove(id: string, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
