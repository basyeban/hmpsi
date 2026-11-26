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
exports.ProgramsService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let ProgramsService = class ProgramsService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll(query) {
        const programs = (await this.firebaseService.get('programs')) || {};
        let list = Object.values(programs);
        if (query?.periodId) {
            list = list.filter((p) => p.periodId === query.periodId);
        }
        if (query?.status) {
            list = list.filter((p) => p.status?.toLowerCase() === query.status?.toLowerCase());
        }
        if (query?.isPublicOnly) {
            list = list.filter((p) => p.isPublic !== false);
        }
        return list.sort((a, b) => (a.startDate > b.startDate ? 1 : -1));
    }
    async findOne(id) {
        const program = await this.firebaseService.get(`programs/${id}`);
        if (!program)
            throw new common_1.NotFoundException(`Program kerja ${id} tidak ditemukan.`);
        return program;
    }
    async create(data, user) {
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
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Program Kerja', id, `Membuat program kerja: ${data.name}`);
        return this.findOne(id);
    }
    async update(id, updates, user) {
        const existing = await this.findOne(id);
        delete updates.budgetPlanned;
        delete updates.budgetActual;
        delete updates.budget;
        await this.firebaseService.update(`programs/${id}`, updates);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Program Kerja', id, `Memperbarui program kerja: ${updates.name || existing.name}`);
        return this.findOne(id);
    }
    async remove(id, user) {
        const prog = await this.findOne(id);
        await this.firebaseService.remove(`programs/${id}`);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'DELETE', 'Program Kerja', id, `Menghapus program kerja: ${prog.name}`);
        return { success: true, message: 'Program kerja berhasil dihapus.' };
    }
};
exports.ProgramsService = ProgramsService;
exports.ProgramsService = ProgramsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], ProgramsService);
//# sourceMappingURL=programs.service.js.map