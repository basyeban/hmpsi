import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { FirebaseModule } from './firebase/firebase.module';
import { AuthModule, AuthMiddleware } from './auth/auth.module';
import { OrganizationModule } from './organization/organization.module';
import { PeriodsModule } from './periods/periods.module';
import { StructureModule } from './structure/structure.module';
import { ProgramsModule } from './programs/programs.module';
import { EventsModule } from './events/events.module';
import { GalleryModule } from './gallery/gallery.module';
import { CorrespondenceModule } from './correspondence/correspondence.module';
import { AttendanceModule } from './attendance/attendance.module';
import { FinanceModule } from './finance/finance.module';
import { MeetingsModule } from './meetings/meetings.module';
import { ArchivesModule } from './archives/archives.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { UsersModule } from './users/users.module';
import { UploadsModule } from './uploads/uploads.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    FirebaseModule,
    AuthModule,
    OrganizationModule,
    PeriodsModule,
    StructureModule,
    ProgramsModule,
    EventsModule,
    GalleryModule,
    CorrespondenceModule,
    AttendanceModule,
    FinanceModule,
    MeetingsModule,
    ArchivesModule,
    AuditLogsModule,
    UsersModule,
    UploadsModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*');
  }
}
