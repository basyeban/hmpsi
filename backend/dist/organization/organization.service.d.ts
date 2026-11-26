import { FirebaseService } from '../firebase/firebase.service';
export declare class OrganizationService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    getProfile(): Promise<{
        profile: any;
        socialMedia: any;
        contact: any;
    }>;
    updateProfile(data: any, user: any): Promise<{
        profile: any;
        socialMedia: any;
        contact: any;
    }>;
}
