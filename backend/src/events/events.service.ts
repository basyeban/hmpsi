import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class EventsService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll(query?: { isPublicOnly?: boolean; month?: string; category?: string }) {
    const events = (await this.firebaseService.get<Record<string, any>>('events')) || {};
    let list = Object.values(events);

    if (query?.isPublicOnly) {
      list = list.filter((e: any) => e.isPublic !== false);
    }
    if (query?.category) {
      list = list.filter((e: any) => e.category?.toLowerCase() === query.category?.toLowerCase());
    }
    if (query?.month) {
      list = list.filter((e: any) => e.startDate?.startsWith(query.month));
    }

    return list.sort((a: any, b: any) => (a.startDate > b.startDate ? 1 : -1));
  }

  async findOne(id: string) {
    const event = await this.firebaseService.get(`events/${id}`);
    if (!event) throw new NotFoundException(`Agenda ${id} tidak ditemukan.`);
    return event;
  }

  async create(data: any, user: any) {
    const id = await this.firebaseService.push('events', {
      title: data.title,
      category: data.category || 'Internal',
      startDate: data.startDate,
      endDate: data.endDate || data.startDate,
      location: data.location || 'Kampus',
      division: data.division || 'Umum',
      description: data.description || '',
      programId: data.programId || null,
      isPublic: data.isPublic !== undefined ? data.isPublic : true,
      status: data.status || 'Mendatang',
      posterUrl: data.posterUrl || '',
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Kalender Agenda',
      id,
      `Membuat agenda kegiatan: ${data.title}`,
    );

    return this.findOne(id);
  }

  async update(id: string, updates: any, user: any) {
    await this.findOne(id);
    await this.firebaseService.update(`events/${id}`, updates);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Kalender Agenda',
      id,
      `Memperbarui agenda kegiatan: ${updates.title || id}`,
    );

    return this.findOne(id);
  }

  async remove(id: string, user: any) {
    const evt = await this.findOne(id);
    await this.firebaseService.remove(`events/${id}`);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'DELETE',
      'Kalender Agenda',
      id,
      `Menghapus agenda kegiatan: ${evt.title}`,
    );

    return { success: true, message: 'Agenda kegiatan berhasil dihapus.' };
  }
}
