import { FirebaseService } from '../firebase/firebase.service';
export declare class PeriodsService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    findAll(): Promise<any[]>;
    getActivePeriod(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(data: any, user: any): Promise<{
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
    update(id: string, updates: any, user: any): Promise<any>;
    setActive(id: string, user: any): Promise<any>;
    private deactivateAllExcept;
    private copyDataFromPeriod;
}
