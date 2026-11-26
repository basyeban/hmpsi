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
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let EventsService = class EventsService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll(query) {
        const events = (await this.firebaseService.get('events')) || {};
        let list = Object.values(events);
        if (query?.isPublicOnly) {
            list = list.filter((e) => e.isPublic !== false);
        }
        if (query?.category) {
            list = list.filter((e) => e.category?.toLowerCase() === query.category?.toLowerCase());
        }
        if (query?.month) {
            list = list.filter((e) => e.startDate?.startsWith(query.month));
        }
        return list.sort((a, b) => (a.startDate > b.startDate ? 1 : -1));
    }
    async findOne(id) {
        const event = await this.firebaseService.get(`events/${id}`);
        if (!event)
            throw new common_1.NotFoundException(`Agenda ${id} tidak ditemukan.`);
        return event;
    }
    async create(data, user) {
        const id = await this.firebaseService.push('events', {
            title: data.title,
            category: data.category || 'Internal',
            startDate: data.startDate,
            endDate: data.endDate || data.startDate,
            location: data.location || 'Kampus',
            division: data.division || 'Umum',
            description: data.description || '',
            programId: data.programId || null,
            isPublic: data.isPublic !== undefined ? data.isPublic : true,
            status: data.status || 'Mendatang',
            posterUrl: data.posterUrl || '',
        });
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Kalender Agenda', id, `Membuat agenda kegiatan: ${data.title}`);
        return this.findOne(id);
    }
    async update(id, updates, user) {
        await this.findOne(id);
        await this.firebaseService.update(`events/${id}`, updates);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Kalender Agenda', id, `Memperbarui agenda kegiatan: ${updates.title || id}`);
        return this.findOne(id);
    }
    async remove(id, user) {
        const evt = await this.findOne(id);
        await this.firebaseService.remove(`events/${id}`);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'DELETE', 'Kalender Agenda', id, `Menghapus agenda kegiatan: ${evt.title}`);
        return { success: true, message: 'Agenda kegiatan berhasil dihapus.' };
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], EventsService);
//# sourceMappingURL=events.service.js.map