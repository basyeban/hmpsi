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
exports.PeriodsService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let PeriodsService = class PeriodsService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll() {
        const periods = (await this.firebaseService.get('periods')) || {};
        return Object.values(periods).sort((a, b) => (b.name > a.name ? 1 : -1));
    }
    async getActivePeriod() {
        const periods = await this.findAll();
        return periods.find((p) => p.status === 'active') || periods[0] || null;
    }
    async findOne(id) {
        const period = await this.firebaseService.get(`periods/${id}`);
        if (!period)
            throw new common_1.NotFoundException(`Periode ${id} tidak ditemukan.`);
        return period;
    }
    async create(data, user) {
        const periodId = data.id || data.name.replace(/\//g, '-').trim();
        const existing = await this.firebaseService.get(`periods/${periodId}`);
        if (existing) {
            throw new common_1.BadRequestException(`Periode ${data.name} sudah ada.`);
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
        if (data.copyFromPeriodId) {
            await this.copyDataFromPeriod(data.copyFromPeriodId, periodId);
        }
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Periode', periodId, `Membuat periode kepengurusan baru: ${newPeriod.name} (${newPeriod.cabinetName})`);
        return newPeriod;
    }
    async update(id, updates, user) {
        const existing = await this.findOne(id);
        if (updates.status === 'active' && existing.status !== 'active') {
            await this.deactivateAllExcept(id);
        }
        const merged = { ...existing, ...updates, id };
        await this.firebaseService.set(`periods/${id}`, merged);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Periode', id, `Memperbarui periode ${existing.name}`);
        return merged;
    }
    async setActive(id, user) {
        await this.deactivateAllExcept(id);
        await this.firebaseService.update(`periods/${id}`, { status: 'active' });
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'ACTIVATE', 'Periode', id, `Mengaktifkan periode ${id} sebagai kepengurusan aktif`);
        return this.findOne(id);
    }
    async deactivateAllExcept(activeId) {
        const periods = (await this.firebaseService.get('periods')) || {};
        for (const key of Object.keys(periods)) {
            if (key !== activeId && periods[key].status === 'active') {
                await this.firebaseService.update(`periods/${key}`, { status: 'archived' });
            }
        }
    }
    async copyDataFromPeriod(sourcePeriodId, targetPeriodId) {
        const structures = (await this.firebaseService.get('structures')) || {};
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
};
exports.PeriodsService = PeriodsService;
exports.PeriodsService = PeriodsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], PeriodsService);
//# sourceMappingURL=periods.service.js.map