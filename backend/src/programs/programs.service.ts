import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class ProgramsService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll(query?: { periodId?: string; status?: string; isPublicOnly?: boolean }) {
    const programs = (await this.firebaseService.get<Record<string, any>>('programs')) || {};
    let list = Object.values(programs);

    if (query?.periodId) {
      list = list.filter((p: any) => p.periodId === query.periodId);
    }
    if (query?.status) {
      list = list.filter((p: any) => p.status?.toLowerCase() === query.status?.toLowerCase());
    }
    if (query?.isPublicOnly) {
      list = list.filter((p: any) => p.isPublic !== false);
    }

    return list.sort((a: any, b: any) => (a.startDate > b.startDate ? 1 : -1));
  }

  async findOne(id: string) {
    const program = await this.firebaseService.get(`programs/${id}`);
    if (!program) throw new NotFoundException(`Program kerja ${id} tidak ditemukan.`);
    return program;
  }

  // PRD 27.6: Hapus seluruh elemen anggaran dan progress dana dari program kerja
  async create(data: any, user: any) {
    const id = await this.firebaseService.push('programs', {
      name: data.name,
      description: data.description || '',
      purpose: data.purpose || '',
      division: data.division || 'Umum',
      personInCharge: data.personInCharge || '',
      periodId: data.periodId || '2026-2027',
      startDate: data.startDate,
      endDate: data.endDate || data.startDate,
      location: data.location || 'Kampus',
      posterUrl: data.posterUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
      status: data.status || 'Direncanakan',
      progressPercent: Number(data.progressPercent) || 0,
      isPublic: data.isPublic !== undefined ? data.isPublic : true,
      documentationNotes: data.documentationNotes || '',
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Program Kerja',
      id,
      `Membuat program kerja: ${data.name}`,
    );

    return this.findOne(id);
  }

  async update(id: string, updates: any, user: any) {
    const existing = await this.findOne(id);
    // Ensure no budget fields are injected
    delete updates.budgetPlanned;
    delete updates.budgetActual;
    delete updates.budget;

    await this.firebaseService.update(`programs/${id}`, updates);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Program Kerja',
      id,
      `Memperbarui program kerja: ${updates.name || existing.name}`,
    );

    return this.findOne(id);
  }

  async remove(id: string, user: any) {
    const prog = await this.findOne(id);
    await this.firebaseService.remove(`programs/${id}`);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'DELETE',
      'Program Kerja',
      id,
      `Menghapus program kerja: ${prog.name}`,
    );

    return { success: true, message: 'Program kerja berhasil dihapus.' };
  }
}
