import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class MeetingsService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll() {
    const data = (await this.firebaseService.get<Record<string, any>>('meetings')) || {};
    return Object.values(data).sort((a: any, b: any) => (a.date > b.date ? -1 : 1));
  }

  async findOne(id: string) {
    const item = await this.firebaseService.get(`meetings/${id}`);
    if (!item) throw new NotFoundException(`Notulensi rapat ${id} tidak ditemukan.`);
    return item;
  }

  async create(data: any, user: any) {
    const id = await this.firebaseService.push('meetings', {
      meetingName: data.meetingName,
      date: data.date || new Date().toISOString().split('T')[0],
      time: data.time || '19:00 - 21:00 WIB',
      attendeesCount: Number(data.attendeesCount) || 1,
      agenda: data.agenda,
      notes: data.notes || '',
      decisions: data.decisions || '',
      followUp: data.followUp || '',
      fileUrl: data.fileUrl || '/documents/notulensi-sample.pdf',
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Notulensi Rapat',
      id,
      `Membuat notulensi rapat: ${data.meetingName}`,
    );

    return this.findOne(id);
  }
}
