import { OrganizationService } from './organization.service';
export declare class OrganizationController {
    private readonly orgService;
    constructor(orgService: OrganizationService);
    getProfile(): Promise<{
        profile: any;
        socialMedia: any;
        contact: any;
    }>;
    updateProfile(body: any, req: any): Promise<{
        profile: any;
        socialMedia: any;
        contact: any;
    }>;
}
