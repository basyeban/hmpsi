import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class PeriodsService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll() {
    const periods = (await this.firebaseService.get<Record<string, any>>('periods')) || {};
    return Object.values(periods).sort((a: any, b: any) => (b.name > a.name ? 1 : -1));
  }

  async getActivePeriod() {
    const periods = await this.findAll();
    return periods.find((p: any) => p.status === 'active') || periods[0] || null;
  }

  async findOne(id: string) {
    const period = await this.firebaseService.get(`periods/${id}`);
    if (!period) throw new NotFoundException(`Periode ${id} tidak ditemukan.`);
    return period;
  }

  async create(data: any, user: any) {
    const periodId = data.id || data.name.replace(/\//g, '-').trim();
    const existing = await this.firebaseService.get(`periods/${periodId}`);
    if (existing) {
      throw new BadRequestException(`Periode ${data.name} sudah ada.`);
    }

    const newPeriod = {
      id: periodId,
      name: data.name,
      cabinetName: data.cabinetName || '',
      leader: data.leader || '',
      viceLeader: data.viceLeader || '',
      status: data.status || 'archived',
      vision: data.vision || '',
      missions: data.missions || [],
      startDate: data.startDate || '',
      endDate: data.endDate || '',
      createdAt: new Date().toISOString(),
    };

    if (newPeriod.status === 'active') {
      await this.deactivateAllExcept(periodId);
    }

    await this.firebaseService.set(`periods/${periodId}`, newPeriod);

    // Optional copy structure/programs from source period
    if (data.copyFromPeriodId) {
      await this.copyDataFromPeriod(data.copyFromPeriodId, periodId);
    }

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Periode',
      periodId,
      `Membuat periode kepengurusan baru: ${newPeriod.name} (${newPeriod.cabinetName})`,
    );

    return newPeriod;
  }

  async update(id: string, updates: any, user: any) {
    const existing = await this.findOne(id);
    if (updates.status === 'active' && existing.status !== 'active') {
      await this.deactivateAllExcept(id);
    }

    const merged = { ...existing, ...updates, id };
    await this.firebaseService.set(`periods/${id}`, merged);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Periode',
      id,
      `Memperbarui periode ${existing.name}`,
    );

    return merged;
  }

  async setActive(id: string, user: any) {
    await this.deactivateAllExcept(id);
    await this.firebaseService.update(`periods/${id}`, { status: 'active' });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'ACTIVATE',
      'Periode',
      id,
      `Mengaktifkan periode ${id} sebagai kepengurusan aktif`,
    );

    return this.findOne(id);
  }

  private async deactivateAllExcept(activeId: string) {
    const periods = (await this.firebaseService.get<Record<string, any>>('periods')) || {};
    for (const key of Object.keys(periods)) {
      if (key !== activeId && periods[key].status === 'active') {
        await this.firebaseService.update(`periods/${key}`, { status: 'archived' });
      }
    }
  }

  private async copyDataFromPeriod(sourcePeriodId: string, targetPeriodId: string) {
    const structures = (await this.firebaseService.get<Record<string, any>>('structures')) || {};
    for (const item of Object.values(structures)) {
      if (item.periodId === sourcePeriodId) {
        await this.firebaseService.push('structures', {
          ...item,
          periodId: targetPeriodId,
          id: undefined,
        });
      }
    }
  }
}
