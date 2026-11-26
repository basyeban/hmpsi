"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let AttendanceService = class AttendanceService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async getSessions() {
        const sessions = (await this.firebaseService.get('attendance_sessions')) || {};
        return Object.values(sessions).sort((a, b) => (a.date > b.date ? -1 : 1));
    }
    async getSession(id) {
        const session = await this.firebaseService.get(`attendance_sessions/${id}`);
        if (!session)
            throw new common_1.NotFoundException(`Sesi presensi ${id} tidak ditemukan.`);
        const allRecords = (await this.firebaseService.get('attendance')) || {};
        const attendees = Object.values(allRecords).filter((rec) => rec.sessionId === id);
        return { ...session, attendees };
    }
    async createSession(data, user) {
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
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Presensi', id, `Membuat sesi presensi digital: ${data.title} dengan token QR ${qrToken}`);
        return this.getSession(id);
    }
    async toggleSessionStatus(id, user) {
        const session = await this.firebaseService.get(`attendance_sessions/${id}`);
        if (!session)
            throw new common_1.NotFoundException('Sesi tidak ditemukan');
        const newStatus = !session.isActive;
        await this.firebaseService.update(`attendance_sessions/${id}`, { isActive: newStatus });
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Presensi', id, `Mengubah status sesi presensi ${session.title} menjadi ${newStatus ? 'Buka' : 'Tutup'}`);
        return this.getSession(id);
    }
    async submitAttendance(data) {
        let session = null;
        const allSessions = (await this.firebaseService.get('attendance_sessions')) || {};
        if (data.sessionId) {
            session = allSessions[data.sessionId];
        }
        else if (data.qrToken) {
            session = Object.values(allSessions).find((s) => s.qrToken === data.qrToken);
        }
        if (!session) {
            throw new common_1.NotFoundException('Sesi presensi tidak ditemukan atau kode QR tidak valid.');
        }
        if (!session.isActive) {
            throw new common_1.BadRequestException('Sesi presensi ini telah ditutup.');
        }
        const normalizedNim = data.nim.trim().toLowerCase();
        const allRecords = (await this.firebaseService.get('attendance')) || {};
        const alreadyPresent = Object.values(allRecords).find((rec) => rec.sessionId === session.id && rec.nim.trim().toLowerCase() === normalizedNim);
        if (alreadyPresent) {
            throw new common_1.BadRequestException('Presensi untuk kegiatan ini sudah tercatat.');
        }
        const recordId = await this.firebaseService.push('attendance', {
            sessionId: session.id,
            studentName: data.studentName.trim(),
            nim: data.nim.trim(),
            status: data.status || 'Hadir',
            timestamp: new Date().toISOString(),
            notes: data.notes || '',
        });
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
    async recordManual(sessionId, body, user) {
        const res = await this.submitAttendance({
            sessionId,
            studentName: body.studentName,
            nim: body.nim,
            status: body.status || 'Hadir',
            notes: body.notes || 'Input manual oleh sekretariat',
        });
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Presensi Manual', sessionId, `Mencatat presensi manual untuk ${body.studentName} (${body.nim})`);
        return res;
    }
    async correctAttendanceRecord(recordId, data, user) {
        const existing = await this.firebaseService.get(`attendance/${recordId}`);
        if (!existing) {
            throw new common_1.NotFoundException(`Data presensi dengan ID ${recordId} tidak ditemukan.`);
        }
        const updates = {
            status: data.status,
            notes: data.notes !== undefined ? data.notes : existing.notes,
            correctedBy: user?.fullName || 'Sekretaris',
            correctedAt: new Date().toISOString(),
            correctionReason: data.correctionReason || 'Koreksi status kehadiran oleh Sekretaris',
        };
        await this.firebaseService.update(`attendance/${recordId}`, updates);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Koreksi Presensi', recordId, `Koreksi status presensi ${existing.studentName} (${existing.nim}) menjadi "${data.status}". Alasan: ${data.correctionReason}`);
        return this.firebaseService.get(`attendance/${recordId}`);
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], AttendanceService);
//# sourceMappingURL=attendance.service.js.map