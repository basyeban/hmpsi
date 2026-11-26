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
exports.MeetingsService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let MeetingsService = class MeetingsService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll() {
        const data = (await this.firebaseService.get('meetings')) || {};
        return Object.values(data).sort((a, b) => (a.date > b.date ? -1 : 1));
    }
    async findOne(id) {
        const item = await this.firebaseService.get(`meetings/${id}`);
        if (!item)
            throw new common_1.NotFoundException(`Notulensi rapat ${id} tidak ditemukan.`);
        return item;
    }
    async create(data, user) {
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
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Notulensi Rapat', id, `Membuat notulensi rapat: ${data.meetingName}`);
        return this.findOne(id);
    }
};
exports.MeetingsService = MeetingsService;
exports.MeetingsService = MeetingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], MeetingsService);
//# sourceMappingURL=meetings.service.js.map