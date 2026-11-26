import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class OrganizationService {
  constructor(private readonly firebaseService: FirebaseService) {}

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

  async updateProfile(data: any, user: any) {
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

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Profil Organisasi',
      'organization',
      'Memperbarui informasi profil, sosial media, atau kontak HMPSI.',
    );

    return this.getProfile();
  }
}
