"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let OrganizationService = class OrganizationService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async getProfile() {
        const profile = await this.firebaseService.get('organization/profile');
        const social = await this.firebaseService.get('organization/social_media');
        const contact = await this.firebaseService.get('organization/contact');
        return {
            profile: profile || {},
            socialMedia: social || {},
            contact: contact || {},
        };
    }
    async updateProfile(data, user) {
        if (data.profile) {
            data.profile.updatedAt = new Date().toISOString();
            await this.firebaseService.update('organization/profile', data.profile);
        }
        if (data.socialMedia) {
            await this.firebaseService.update('organization/social_media', data.socialMedia);
        }
        if (data.contact) {
            await this.firebaseService.update('organization/contact', data.contact);
        }
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Profil Organisasi', 'organization', 'Memperbarui informasi profil, sosial media, atau kontak HMPSI.');
        return this.getProfile();
    }
};
exports.OrganizationService = OrganizationService;
exports.OrganizationService = OrganizationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], OrganizationService);
//# sourceMappingURL=organization.service.js.map