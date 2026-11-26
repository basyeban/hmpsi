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
exports.StructureService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let StructureService = class StructureService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll(periodId) {
        const structures = (await this.firebaseService.get('structures')) || {};
        let list = Object.values(structures);
        if (periodId) {
            list = list.filter((item) => item.periodId === periodId);
        }
        return list.sort((a, b) => (a.order || 99) - (b.order || 99));
    }
    async findOne(id) {
        const member = await this.firebaseService.get(`structures/${id}`);
        if (!member)
            throw new common_1.NotFoundException(`Anggota struktur dengan id ${id} tidak ditemukan.`);
        return member;
    }
    async create(data, user) {
        const id = await this.firebaseService.push('structures', {
            name: data.name,
            nim: data.nim || '',
            position: data.position,
            division: data.division,
            periodId: data.periodId,
            photoUrl: data.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
            jobDescription: data.jobDescription || '',
            contact: data.contact || '',
            order: Number(data.order) || 99,
            isActive: data.isActive !== undefined ? data.isActive : true,
        });
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Struktur Organisasi', id, `Menambahkan ${data.name} sebagai ${data.position} (${data.division})`);
        return this.findOne(id);
    }
    async update(id, data, user) {
        await this.findOne(id);
        await this.firebaseService.update(`structures/${id}`, data);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Struktur Organisasi', id, `Memperbarui data struktur anggota ${data.name || id}`);
        return this.findOne(id);
    }
    async remove(id, user) {
        const member = await this.findOne(id);
        await this.firebaseService.remove(`structures/${id}`);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'DELETE', 'Struktur Organisasi', id, `Menghapus anggota struktur ${member.name} (${member.position})`);
        return { success: true, message: 'Anggota struktur berhasil dihapus.' };
    }
};
exports.StructureService = StructureService;
exports.StructureService = StructureService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], StructureService);
//# sourceMappingURL=structure.service.js.map