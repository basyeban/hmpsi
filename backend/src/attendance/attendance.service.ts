import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class AttendanceService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async getSessions() {
    const sessions = (await this.firebaseService.get<Record<string, any>>('attendance_sessions')) || {};
    return Object.values(sessions).sort((a: any, b: any) => (a.date > b.date ? -1 : 1));
  }

  async getSession(id: string) {
    const session = await this.firebaseService.get(`attendance_sessions/${id}`);
    if (!session) throw new NotFoundException(`Sesi presensi ${id} tidak ditemukan.`);
    
    // Attach attendees
    const allRecords = (await this.firebaseService.get<Record<string, any>>('attendance')) || {};
    const attendees = Object.values(allRecords).filter((rec: any) => rec.sessionId === id);
    return { ...session, attendees };
  }

  async createSession(data: any, user: any) {
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const qrToken = `HMPSI-ATT-${randomCode}`;

    const id = await this.firebaseService.push('attendance_sessions', {
      title: data.title,
      eventName: data.eventName || data.title,
      date: data.date || new Date().toISOString().split('T')[0],
      startTime: data.startTime || '09:00',
      endTime: data.endTime || '12:00',
      location: data.location || 'Kampus',
      qrToken,
      isActive: true,
      totalAttendees: 0,
      createdAt: new Date().toISOString(),
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Presensi',
      id,
      `Membuat sesi presensi digital: ${data.title} dengan token QR ${qrToken}`,
    );

    return this.getSession(id);
  }

  async toggleSessionStatus(id: string, user: any) {
    const session = await this.firebaseService.get(`attendance_sessions/${id}`);
    if (!session) throw new NotFoundException('Sesi tidak ditemukan');

    const newStatus = !session.isActive;
    await this.firebaseService.update(`attendance_sessions/${id}`, { isActive: newStatus });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Presensi',
      id,
      `Mengubah status sesi presensi ${session.title} menjadi ${newStatus ? 'Buka' : 'Tutup'}`,
    );

    return this.getSession(id);
  }

  // PRD 27.2: Atomic check & strict anti-duplicate
  async submitAttendance(data: {
    sessionId?: string;
    qrToken?: string;
    studentName: string;
    nim: string;
    status?: string;
    notes?: string;
  }) {
    let session = null;
    const allSessions = (await this.firebaseService.get<Record<string, any>>('attendance_sessions')) || {};

    if (data.sessionId) {
      session = allSessions[data.sessionId];
    } else if (data.qrToken) {
      session = Object.values(allSessions).find((s: any) => s.qrToken === data.qrToken);
    }

    if (!session) {
      throw new NotFoundException('Sesi presensi tidak ditemukan atau kode QR tidak valid.');
    }

    if (!session.isActive) {
      throw new BadRequestException('Sesi presensi ini telah ditutup.');
    }

    const normalizedNim = data.nim.trim().toLowerCase();
    const allRecords = (await this.firebaseService.get<Record<string, any>>('attendance')) || {};
    
    // PRD 27.2 Rule 6: If already recorded, reject with exact message:
    // "Presensi untuk kegiatan ini sudah tercatat."
    const alreadyPresent = Object.values(allRecords).find(
      (rec: any) => rec.sessionId === session.id && rec.nim.trim().toLowerCase() === normalizedNim,
    );

    if (alreadyPresent) {
      throw new BadRequestException('Presensi untuk kegiatan ini sudah tercatat.');
    }

    const recordId = await this.firebaseService.push('attendance', {
      sessionId: session.id,
      studentName: data.studentName.trim(),
      nim: data.nim.trim(),
      status: data.status || 'Hadir',
      timestamp: new Date().toISOString(),
      notes: data.notes || '',
    });

    // Update attendee count
    const updatedCount = (session.totalAttendees || 0) + 1;
    await this.firebaseService.update(`attendance_sessions/${session.id}`, {
      totalAttendees: updatedCount,
    });

    return {
      success: true,
      message: 'Presensi berhasil dicatat!',
      record: {
        id: recordId,
        studentName: data.studentName,
        nim: data.nim,
        status: data.status || 'Hadir',
        sessionTitle: session.title,
      },
    };
  }

  async recordManual(sessionId: string, body: any, user: any) {
    const res = await this.submitAttendance({
      sessionId,
      studentName: body.studentName,
      nim: body.nim,
      status: body.status || 'Hadir',
      notes: body.notes || 'Input manual oleh sekretariat',
    });

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Presensi Manual',
      sessionId,
      `Mencatat presensi manual untuk ${body.studentName} (${body.nim})`,
    );

    return res;
  }

  // PRD 27.2 Rule 8 & 9: Koreksi status presensi oleh Sekretaris (memperbarui record yang sama)
  async correctAttendanceRecord(
    recordId: string,
    data: { status: string; notes?: string; correctionReason: string },
    user: any,
  ) {
    const existing = await this.firebaseService.get(`attendance/${recordId}`);
    if (!existing) {
      throw new NotFoundException(`Data presensi dengan ID ${recordId} tidak ditemukan.`);
    }

    const updates = {
      status: data.status,
      notes: data.notes !== undefined ? data.notes : existing.notes,
      correctedBy: user?.fullName || 'Sekretaris',
      correctedAt: new Date().toISOString(),
      correctionReason: data.correctionReason || 'Koreksi status kehadiran oleh Sekretaris',
    };

    await this.firebaseService.update(`attendance/${recordId}`, updates);

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'UPDATE',
      'Koreksi Presensi',
      recordId,
      `Koreksi status presensi ${existing.studentName} (${existing.nim}) menjadi "${data.status}". Alasan: ${data.correctionReason}`,
    );

    return this.firebaseService.get(`attendance/${recordId}`);
  }
}
