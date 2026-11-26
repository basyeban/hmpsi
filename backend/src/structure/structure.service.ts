import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class StructureService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll(periodId?: string) {
    const structures = (await this.firebaseService.get<Record<string, any>>('structures')) || {};
    let list = Object.values(structures);
    if (periodId) {
      list = list.filter((item: any) => item.periodId === periodId);
    }
    return list.sort((a: any, b: any) => (a.order || 99) - (b.order || 99));
  }

  async findOne(id: string) {
    const member = await this.firebaseService.get(`structures/${id}`);
    if (!member) throw new NotFoundException(`Anggota struktur dengan id ${id} tidak ditemukan.`);
    return member;
  }

  async create(data: any, user: any) {
    const id = await this.firebaseService.push('structures', {
      name: data.name,
      nim: data.nim || '',
      position: data.position,
      division: data.division,
      periodId: data.periodId,
      photoUrl: data.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      jobDescription: data.jobDescription || '',
      contact: data.contact || '',
      order: Number(data.order) || 99,
      isActive: data.isActive !== undefined ? data.isActive : true,
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Struktur Organisasi',
      id,
      `Menambahkan ${data.name} sebagai ${data.position} (${data.division})`,
    );

    return this.findOne(id);
  }

  async update(id: string, data: any, user: any) {
    await this.findOne(id);
    await this.firebaseService.update(`structures/${id}`, data);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Struktur Organisasi',
      id,
      `Memperbarui data struktur anggota ${data.name || id}`,
    );

    return this.findOne(id);
  }

  async remove(id: string, user: any) {
    const member = await this.findOne(id);
    await this.firebaseService.remove(`structures/${id}`);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'DELETE',
      'Struktur Organisasi',
      id,
      `Menghapus anggota struktur ${member.name} (${member.position})`,
    );

    return { success: true, message: 'Anggota struktur berhasil dihapus.' };
  }
}
