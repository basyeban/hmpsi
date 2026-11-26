import { GalleryService } from './gallery.service';
export declare class GalleryController {
    private readonly galleryService;
    constructor(galleryService: GalleryService);
    findAll(periodId?: string, category?: string, album?: string, status?: string): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<any>;
    update(id: string, body: any, req: any): Promise<any>;
    remove(id: string, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
