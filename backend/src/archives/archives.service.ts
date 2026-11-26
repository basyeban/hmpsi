import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class ArchivesService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll(periodId?: string) {
    const data = (await this.firebaseService.get<Record<string, any>>('archives')) || {};
    let list = Object.values(data);
    if (periodId) {
      list = list.filter((a: any) => a.periodId === periodId);
    }
    return list.sort((a: any, b: any) => (a.uploadedAt > b.uploadedAt ? -1 : 1));
  }

  async create(data: any, user: any) {
    const id = await this.firebaseService.push('archives', {
      title: data.title,
      category: data.category || 'Dokumen Kegiatan',
      periodId: data.periodId,
      fileUrl: data.fileUrl || '/documents/arsip-sample.pdf',
      uploadedBy: user?.fullName || 'Pengurus',
      uploadedAt: new Date().toISOString(),
      fileSize: data.fileSize || '1.8 MB',
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Arsip Dokumen',
      id,
      `Mengunggah arsip dokumen: ${data.title} [${data.category}]`,
    );

    return this.firebaseService.get(`archives/${id}`);
  }
}
