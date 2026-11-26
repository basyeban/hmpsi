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
exports.CorrespondenceService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let CorrespondenceService = class CorrespondenceService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async getIncoming() {
        const data = (await this.firebaseService.get('correspondence/incoming')) || {};
        return Object.values(data).sort((a, b) => (a.letterDate > b.letterDate ? -1 : 1));
    }
    async createIncoming(data, user) {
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
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Surat Masuk', id, `Mencatat surat masuk no: ${data.letterNumber} dari ${data.sender}`);
        return this.firebaseService.get(`correspondence/incoming/${id}`);
    }
    async updateIncoming(id, updates, user) {
        await this.firebaseService.update(`correspondence/incoming/${id}`, updates);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Surat Masuk', id, `Memperbarui status/catatan surat masuk: ${updates.letterNumber || id}`);
        return this.firebaseService.get(`correspondence/incoming/${id}`);
    }
    async getOutgoing() {
        const data = (await this.firebaseService.get('correspondence/outgoing')) || {};
        return Object.values(data).sort((a, b) => (a.date > b.date ? -1 : 1));
    }
    generateNextLetterNumber() {
        const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
        const now = new Date();
        const romanMonth = romanMonths[now.getMonth()];
        const year = now.getFullYear();
        const randomSeq = Math.floor(Math.random() * 80) + 20;
        const padded = String(randomSeq).padStart(3, '0');
        return `${padded}/HMPSI/FIKOM/UDB/${romanMonth}/${year}`;
    }
    async createOutgoing(data, user) {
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
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Surat Keluar', id, `Menerbitkan surat keluar no: ${letterNumber} perihal ${data.subject}`);
        return this.firebaseService.get(`correspondence/outgoing/${id}`);
    }
    async updateOutgoing(id, updates, user) {
        await this.firebaseService.update(`correspondence/outgoing/${id}`, updates);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Surat Keluar', id, `Memperbarui surat keluar: ${updates.letterNumber || id}`);
        return this.firebaseService.get(`correspondence/outgoing/${id}`);
    }
};
exports.CorrespondenceService = CorrespondenceService;
exports.CorrespondenceService = CorrespondenceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], CorrespondenceService);
//# sourceMappingURL=correspondence.service.js.map