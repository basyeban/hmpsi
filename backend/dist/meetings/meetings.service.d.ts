import { FirebaseService } from '../firebase/firebase.service';
export declare class MeetingsService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(data: any, user: any): Promise<any>;
}
