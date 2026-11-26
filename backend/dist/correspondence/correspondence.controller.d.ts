import { CorrespondenceService } from './correspondence.service';
export declare class CorrespondenceController {
    private readonly corrService;
    constructor(corrService: CorrespondenceService);
    getIncoming(): Promise<any[]>;
    createIncoming(body: any, req: any): Promise<any>;
    updateIncoming(id: string, body: any, req: any): Promise<any>;
    getOutgoing(): Promise<any[]>;
    generateNumber(): Promise<{
        letterNumber: string;
    }>;
    createOutgoing(body: any, req: any): Promise<any>;
    updateOutgoing(id: string, body: any, req: any): Promise<any>;
}
