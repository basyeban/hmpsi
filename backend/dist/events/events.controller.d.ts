import { EventsService } from './events.service';
export declare class EventsController {
    private readonly eventsService;
    constructor(eventsService: EventsService);
    findAll(isPublic?: string, category?: string, month?: string): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<any>;
    update(id: string, body: any, req: any): Promise<any>;
    remove(id: string, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
