"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CorrespondenceModule = void 0;
const common_1 = require("@nestjs/common");
const correspondence_service_1 = require("./correspondence.service");
const correspondence_controller_1 = require("./correspondence.controller");
let CorrespondenceModule = class CorrespondenceModule {
};
exports.CorrespondenceModule = CorrespondenceModule;
exports.CorrespondenceModule = CorrespondenceModule = __decorate([
    (0, common_1.Module)({
        controllers: [correspondence_controller_1.CorrespondenceController],
        providers: [correspondence_service_1.CorrespondenceService],
        exports: [correspondence_service_1.CorrespondenceService],
    })
], CorrespondenceModule);
//# sourceMappingURL=correspondence.module.js.map