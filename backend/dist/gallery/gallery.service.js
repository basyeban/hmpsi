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
exports.GalleryService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let GalleryService = class GalleryService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll(query) {
        const gallery = (await this.firebaseService.get('gallery')) || {};
        let list = Object.values(gallery);
        if (query?.periodId) {
            list = list.filter((g) => g.periodId === query.periodId);
        }
        if (query?.category) {
            list = list.filter((g) => g.category?.toLowerCase() === query.category?.toLowerCase());
        }
        if (query?.album) {
            list = list.filter((g) => g.album?.toLowerCase() === query.album?.toLowerCase());
        }
        if (query?.status) {
            list = list.filter((g) => g.status?.toLowerCase() === query.status?.toLowerCase());
        }
        return list.sort((a, b) => (a.date > b.date ? -1 : 1));
    }
    async findOne(id) {
        const item = await this.firebaseService.get(`gallery/${id}`);
        if (!item)
            throw new common_1.NotFoundException(`Item galeri ${id} tidak ditemukan.`);
        return item;
    }
    async create(data, user) {
        const id = await this.firebaseService.push('gallery', {
            title: data.title,
            album: data.album || 'Dokumentasi',
            description: data.description || '',
            date: data.date || new Date().toISOString().split('T')[0],
            category: data.category || 'Internal',
            periodId: data.periodId || '2026-2027',
            imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000&auto=format&fit=crop&q=80',
            status: data.status || 'Published',
            isPublic: data.isPublic !== undefined ? data.isPublic : true,
            order: Number(data.order) || 1,
        });
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Galeri', id, `Menambahkan foto galeri: ${data.title}`);
        return this.findOne(id);
    }
    async update(id, updates, user) {
        const existing = await this.findOne(id);
        const merged = {
            ...existing,
            ...updates,
            id,
        };
        await this.firebaseService.set(`gallery/${id}`, merged);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'UPDATE', 'Galeri', id, `Memperbarui foto/album galeri: ${updates.title || existing.title}`);
        return this.findOne(id);
    }
    async remove(id, user) {
        const item = await this.findOne(id);
        await this.firebaseService.remove(`gallery/${id}`);
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'DELETE', 'Galeri', id, `Menghapus foto galeri: ${item.title}`);
        return { success: true, message: 'Foto galeri berhasil dihapus.' };
    }
};
exports.GalleryService = GalleryService;
exports.GalleryService = GalleryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], GalleryService);
//# sourceMappingURL=gallery.service.js.map