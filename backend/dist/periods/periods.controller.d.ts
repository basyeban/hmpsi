import { PeriodsService } from './periods.service';
export declare class PeriodsController {
    private readonly periodsService;
    constructor(periodsService: PeriodsService);
    findAll(): Promise<any[]>;
    getActive(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<{
        id: any;
        name: any;
        cabinetName: any;
        leader: any;
        viceLeader: any;
        status: any;
        vision: any;
        missions: any;
        startDate: any;
        endDate: any;
        createdAt: string;
    }>;
    update(id: string, body: any, req: any): Promise<any>;
    setActive(id: string, req: any): Promise<any>;
}
