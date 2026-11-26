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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CorrespondenceController = void 0;
const common_1 = require("@nestjs/common");
const correspondence_service_1 = require("./correspondence.service");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const role_enum_1 = require("../common/enums/role.enum");
let CorrespondenceController = class CorrespondenceController {
    constructor(corrService) {
        this.corrService = corrService;
    }
    async getIncoming() {
        return this.corrService.getIncoming();
    }
    async createIncoming(body, req) {
        return this.corrService.createIncoming(body, req.user);
    }
    async updateIncoming(id, body, req) {
        return this.corrService.updateIncoming(id, body, req.user);
    }
    async getOutgoing() {
        return this.corrService.getOutgoing();
    }
    async generateNumber() {
        return { letterNumber: this.corrService.generateNextLetterNumber() };
    }
    async createOutgoing(body, req) {
        return this.corrService.createOutgoing(body, req.user);
    }
    async updateOutgoing(id, body, req) {
        return this.corrService.updateOutgoing(id, body, req.user);
    }
};
exports.CorrespondenceController = CorrespondenceController;
__decorate([
    (0, common_1.Get)('incoming'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.ADMIN, role_enum_1.Role.SEKRETARIS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CorrespondenceController.prototype, "getIncoming", null);
__decorate([
    (0, common_1.Post)('incoming'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SEKRETARIS),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CorrespondenceController.prototype, "createIncoming", null);
__decorate([
    (0, common_1.Put)('incoming/:id'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SEKRETARIS),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], CorrespondenceController.prototype, "updateIncoming", null);
__decorate([
    (0, common_1.Get)('outgoing'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.ADMIN, role_enum_1.Role.SEKRETARIS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CorrespondenceController.prototype, "getOutgoing", null);
__decorate([
    (0, common_1.Get)('outgoing/generate-number'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SEKRETARIS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CorrespondenceController.prototype, "generateNumber", null);
__decorate([
    (0, common_1.Post)('outgoing'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SEKRETARIS),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CorrespondenceController.prototype, "createOutgoing", null);
__decorate([
    (0, common_1.Put)('outgoing/:id'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SEKRETARIS),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], CorrespondenceController.prototype, "updateOutgoing", null);
exports.CorrespondenceController = CorrespondenceController = __decorate([
    (0, common_1.Controller)('correspondence'),
    __metadata("design:paramtypes", [correspondence_service_1.CorrespondenceService])
], CorrespondenceController);
//# sourceMappingURL=correspondence.controller.js.map