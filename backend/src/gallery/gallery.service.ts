import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class GalleryService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll(query?: { periodId?: string; category?: string; album?: string; status?: string }) {
    const gallery = (await this.firebaseService.get<Record<string, any>>('gallery')) || {};
    let list = Object.values(gallery);

    if (query?.periodId) {
      list = list.filter((g: any) => g.periodId === query.periodId);
    }
    if (query?.category) {
      list = list.filter((g: any) => g.category?.toLowerCase() === query.category?.toLowerCase());
    }
    if (query?.album) {
      list = list.filter((g: any) => g.album?.toLowerCase() === query.album?.toLowerCase());
    }
    if (query?.status) {
      list = list.filter((g: any) => g.status?.toLowerCase() === query.status?.toLowerCase());
    }

    return list.sort((a: any, b: any) => (a.date > b.date ? -1 : 1));
  }

  async findOne(id: string) {
    const item = await this.firebaseService.get(`gallery/${id}`);
    if (!item) throw new NotFoundException(`Item galeri ${id} tidak ditemukan.`);
    return item;
  }

  async create(data: any, user: any) {
    const id = await this.firebaseService.push('gallery', {
      title: data.title,
      album: data.album || 'Dokumentasi',
      description: data.description || '',
      date: data.date || new Date().toISOString().split('T')[0],
      category: data.category || 'Internal',
      periodId: data.periodId || '2026-2027',
      imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000&auto=format&fit=crop&q=80',
      status: data.status || 'Published',
      isPublic: data.isPublic !== undefined ? data.isPublic : true,
      order: Number(data.order) || 1,
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Galeri',
      id,
      `Menambahkan foto galeri: ${data.title}`,
    );

    return this.findOne(id);
  }

  // PRD 27.7: Update Gallery item
  async update(id: string, updates: any, user: any) {
    const existing = await this.findOne(id);
    const merged = {
      ...existing,
      ...updates,
      id,
    };
    await this.firebaseService.set(`gallery/${id}`, merged);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Galeri',
      id,
      `Memperbarui foto/album galeri: ${updates.title || existing.title}`,
    );

    return this.findOne(id);
  }

  async remove(id: string, user: any) {
    const item = await this.findOne(id);
    await this.firebaseService.remove(`gallery/${id}`);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'DELETE',
      'Galeri',
      id,
      `Menghapus foto galeri: ${item.title}`,
    );

    return { success: true, message: 'Foto galeri berhasil dihapus.' };
  }
}
