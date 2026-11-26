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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let UsersService = class UsersService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async findAll() {
        const users = (await this.firebaseService.get('users')) || {};
        return Object.values(users);
    }
    async findOne(id) {
        const user = await this.firebaseService.get(`users/${id}`);
        if (!user)
            throw new common_1.NotFoundException('Pengguna tidak ditemukan');
        return user;
    }
    async updateUserRole(id, role, userActing) {
        const user = await this.findOne(id);
        await this.firebaseService.update(`users/${id}`, { role });
        await this.firebaseService.logAudit(userActing?.id, userActing?.fullName, userActing?.role, 'UPDATE_ROLE', 'Manajemen Pengguna', id, `Mengubah hak akses ${user.fullName} menjadi ${role}`);
        return this.findOne(id);
    }
    async toggleActive(id, userActing) {
        const user = await this.findOne(id);
        const newStatus = !user.isActive;
        await this.firebaseService.update(`users/${id}`, { isActive: newStatus });
        await this.firebaseService.logAudit(userActing?.id, userActing?.fullName, userActing?.role, 'STATUS_CHANGE', 'Manajemen Pengguna', id, `Mengubah status aktif ${user.fullName} menjadi ${newStatus ? 'Aktif' : 'Non-Aktif'}`);
        return this.findOne(id);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], UsersService);
//# sourceMappingURL=users.service.js.map