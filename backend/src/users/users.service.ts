import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class UsersService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll() {
    const users = (await this.firebaseService.get<Record<string, any>>('users')) || {};
    return Object.values(users);
  }

  async findOne(id: string) {
    const user = await this.firebaseService.get(`users/${id}`);
    if (!user) throw new NotFoundException('Pengguna tidak ditemukan');
    return user;
  }

  async updateUserRole(id: string, role: string, userActing: any) {
    const user = await this.findOne(id);
    await this.firebaseService.update(`users/${id}`, { role });

    await this.firebaseService.logAudit(
      userActing?.id,
      userActing?.fullName,
      userActing?.role,
      'UPDATE_ROLE',
      'Manajemen Pengguna',
      id,
      `Mengubah hak akses ${user.fullName} menjadi ${role}`,
    );

    return this.findOne(id);
  }

  async toggleActive(id: string, userActing: any) {
    const user = await this.findOne(id);
    const newStatus = !user.isActive;
    await this.firebaseService.update(`users/${id}`, { isActive: newStatus });

    await this.firebaseService.logAudit(
      userActing?.id,
      userActing?.fullName,
      userActing?.role,
      'STATUS_CHANGE',
      'Manajemen Pengguna',
      id,
      `Mengubah status aktif ${user.fullName} menjadi ${newStatus ? 'Aktif' : 'Non-Aktif'}`,
    );

    return this.findOne(id);
  }
}
