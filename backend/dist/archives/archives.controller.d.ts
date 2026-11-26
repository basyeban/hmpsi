import { ArchivesService } from './archives.service';
export declare class ArchivesController {
    private readonly archivesService;
    constructor(archivesService: ArchivesService);
    findAll(periodId?: string): Promise<any[]>;
    create(body: any, req: any): Promise<any>;
}
