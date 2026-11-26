"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const firebase_module_1 = require("./firebase/firebase.module");
const auth_module_1 = require("./auth/auth.module");
const organization_module_1 = require("./organization/organization.module");
const periods_module_1 = require("./periods/periods.module");
const structure_module_1 = require("./structure/structure.module");
const programs_module_1 = require("./programs/programs.module");
const events_module_1 = require("./events/events.module");
const gallery_module_1 = require("./gallery/gallery.module");
const correspondence_module_1 = require("./correspondence/correspondence.module");
const attendance_module_1 = require("./attendance/attendance.module");
const finance_module_1 = require("./finance/finance.module");
const meetings_module_1 = require("./meetings/meetings.module");
const archives_module_1 = require("./archives/archives.module");
const audit_logs_module_1 = require("./audit-logs/audit-logs.module");
const users_module_1 = require("./users/users.module");
const uploads_module_1 = require("./uploads/uploads.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(auth_module_1.AuthMiddleware).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            firebase_module_1.FirebaseModule,
            auth_module_1.AuthModule,
            organization_module_1.OrganizationModule,
            periods_module_1.PeriodsModule,
            structure_module_1.StructureModule,
            programs_module_1.ProgramsModule,
            events_module_1.EventsModule,
            gallery_module_1.GalleryModule,
            correspondence_module_1.CorrespondenceModule,
            attendance_module_1.AttendanceModule,
            finance_module_1.FinanceModule,
            meetings_module_1.MeetingsModule,
            archives_module_1.ArchivesModule,
            audit_logs_module_1.AuditLogsModule,
            users_module_1.UsersModule,
            uploads_module_1.UploadsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map