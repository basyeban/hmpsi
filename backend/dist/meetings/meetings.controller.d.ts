import { MeetingsService } from './meetings.service';
export declare class MeetingsController {
    private readonly meetingsService;
    constructor(meetingsService: MeetingsService);
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<any>;
}
