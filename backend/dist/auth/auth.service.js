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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
const role_enum_1 = require("../common/enums/role.enum");
let AuthService = class AuthService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async validateUserToken(authHeader) {
        if (!authHeader) {
            return null;
        }
        const token = authHeader.replace(/^Bearer\s+/i, '').trim();
        if (!token) {
            return null;
        }
        const users = (await this.firebaseService.get('users')) || {};
        if (token.startsWith('demo-token-')) {
            const roleStr = token.replace('demo-token-', '').toUpperCase();
            const targetUser = Object.values(users).find((u) => u.role === roleStr);
            if (targetUser) {
                return targetUser;
            }
        }
        const user = Object.values(users).find((u) => u.id === token || u.email === token || `Bearer ${u.id}` === authHeader);
        if (user) {
            return user;
        }
        if (token.toLowerCase().includes('admin')) {
            return {
                id: 'usr-admin',
                fullName: 'Fajar Pratama (Ketua Umum)',
                email: 'admin@hmpsi.org',
                role: role_enum_1.Role.ADMIN,
            };
        }
        if (token.toLowerCase().includes('sekretaris')) {
            return {
                id: 'usr-sekretaris',
                fullName: 'Dinda Larasati (Sekretaris)',
                email: 'sekretaris@hmpsi.org',
                role: role_enum_1.Role.SEKRETARIS,
            };
        }
        if (token.toLowerCase().includes('bendahara')) {
            return {
                id: 'usr-bendahara',
                fullName: 'Nabila Putri (Bendahara)',
                email: 'bendahara@hmpsi.org',
                role: role_enum_1.Role.BENDAHARA,
            };
        }
        return null;
    }
    async login(email, roleRequested) {
        const users = (await this.firebaseService.get('users')) || {};
        let matchedUser = Object.values(users).find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!matchedUser && roleRequested) {
            matchedUser = Object.values(users).find((u) => u.role === roleRequested);
        }
        if (!matchedUser) {
            throw new common_1.UnauthorizedException('Kredensial atau email tidak ditemukan di database pengurus.');
        }
        if (!matchedUser.isActive) {
            throw new common_1.UnauthorizedException('Akun pengurus sedang non-aktif.');
        }
        await this.firebaseService.update(`users/${matchedUser.id}`, {
            lastLogin: new Date().toISOString(),
        });
        await this.firebaseService.logAudit(matchedUser.id, matchedUser.fullName, matchedUser.role, 'LOGIN', 'Auth', matchedUser.id, `Pengurus login ke sistem dengan role ${matchedUser.role}`);
        return {
            token: `demo-token-${matchedUser.role.toLowerCase()}`,
            user: {
                id: matchedUser.id,
                email: matchedUser.email,
                fullName: matchedUser.fullName,
                role: matchedUser.role,
            },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], AuthService);
//# sourceMappingURL=auth.service.js.map