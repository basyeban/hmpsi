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
exports.ArchivesService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let ArchivesService = class ArchivesService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll(periodId) {
        const data = (await this.firebaseService.get('archives')) || {};
        let list = Object.values(data);
        if (periodId) {
            list = list.filter((a) => a.periodId === periodId);
        }
        return list.sort((a, b) => (a.uploadedAt > b.uploadedAt ? -1 : 1));
    }
    async create(data, user) {
        const id = await this.firebaseService.push('archives', {
            title: data.title,
            category: data.category || 'Dokumen Kegiatan',
            periodId: data.periodId,
            fileUrl: data.fileUrl || '/documents/arsip-sample.pdf',
            uploadedBy: user?.fullName || 'Pengurus',
            uploadedAt: new Date().toISOString(),
            fileSize: data.fileSize || '1.8 MB',
        });
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Arsip Dokumen', id, `Mengunggah arsip dokumen: ${data.title} [${data.category}]`);
        return this.firebaseService.get(`archives/${id}`);
    }
};
exports.ArchivesService = ArchivesService;
exports.ArchivesService = ArchivesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], ArchivesService);
//# sourceMappingURL=archives.service.js.map