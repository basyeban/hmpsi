import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class CorrespondenceService {
  constructor(private readonly firebaseService: FirebaseService) {}

  // --- Surat Masuk ---
  async getIncoming() {
    const data = (await this.firebaseService.get<Record<string, any>>('correspondence/incoming')) || {};
    return Object.values(data).sort((a: any, b: any) => (a.letterDate > b.letterDate ? -1 : 1));
  }

  async createIncoming(data: any, user: any) {
    const id = await this.firebaseService.push('correspondence/incoming', {
      letterNumber: data.letterNumber,
      sender: data.sender,
      letterDate: data.letterDate,
      receivedDate: data.receivedDate || new Date().toISOString().split('T')[0],
      subject: data.subject,
      destination: data.destination || 'Pengurus HMPSI',
      category: data.category || 'Undangan',
      fileUrl: data.fileUrl || '/documents/surat-masuk-sample.pdf',
      status: data.status || 'Diterima',
      notes: data.notes || '',
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Surat Masuk',
      id,
      `Mencatat surat masuk no: ${data.letterNumber} dari ${data.sender}`,
    );

    return this.firebaseService.get(`correspondence/incoming/${id}`);
  }

  async updateIncoming(id: string, updates: any, user: any) {
    await this.firebaseService.update(`correspondence/incoming/${id}`, updates);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Surat Masuk',
      id,
      `Memperbarui status/catatan surat masuk: ${updates.letterNumber || id}`,
    );

    return this.firebaseService.get(`correspondence/incoming/${id}`);
  }

  // --- Surat Keluar ---
  async getOutgoing() {
    const data = (await this.firebaseService.get<Record<string, any>>('correspondence/outgoing')) || {};
    return Object.values(data).sort((a: any, b: any) => (a.date > b.date ? -1 : 1));
  }

  generateNextLetterNumber(): string {
    const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const now = new Date();
    const romanMonth = romanMonths[now.getMonth()];
    const year = now.getFullYear();
    const randomSeq = Math.floor(Math.random() * 80) + 20;
    const padded = String(randomSeq).padStart(3, '0');
    return `${padded}/HMPSI/FIKOM/UDB/${romanMonth}/${year}`;
  }

  async createOutgoing(data: any, user: any) {
    const letterNumber = data.letterNumber || this.generateNextLetterNumber();
    const id = await this.firebaseService.push('correspondence/outgoing', {
      letterNumber,
      date: data.date || new Date().toISOString().split('T')[0],
      recipient: data.recipient,
      subject: data.subject,
      personInCharge: data.personInCharge || user?.fullName || 'Sekretaris HMPSI',
      template: data.template || 'Undangan',
      fileUrl: data.fileUrl || '/documents/surat-keluar-sample.pdf',
      status: data.status || 'Terkirim',
      notes: data.notes || '',
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Surat Keluar',
      id,
      `Menerbitkan surat keluar no: ${letterNumber} perihal ${data.subject}`,
    );

    return this.firebaseService.get(`correspondence/outgoing/${id}`);
  }

  async updateOutgoing(id: string, updates: any, user: any) {
    await this.firebaseService.update(`correspondence/outgoing/${id}`, updates);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Surat Keluar',
      id,
      `Memperbarui surat keluar: ${updates.letterNumber || id}`,
    );

    return this.firebaseService.get(`correspondence/outgoing/${id}`);
  }
}
