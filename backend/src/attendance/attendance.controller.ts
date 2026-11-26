import { Controller, Get, Post, Put, Param, Body, UseGuards, Req } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get('sessions')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.SEKRETARIS)
  async getSessions() {
    return this.attendanceService.getSessions();
  }

  @Get('sessions/:id')
  async getSession(@Param('id') id: string) {
    return this.attendanceService.getSession(id);
  }

  // PRD 27.8 & 27.10: Hanya Sekretaris yang berwenang membuat sesi presensi
  @Post('sessions')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async createSession(@Body() body: any, @Req() req: any) {
    return this.attendanceService.createSession(body, req.user);
  }

  // PRD 27.8 & 27.10: Hanya Sekretaris yang berwenang membuka/menutup sesi
  @Put('sessions/:id/toggle')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async toggleSession(@Param('id') id: string, @Req() req: any) {
    return this.attendanceService.toggleSessionStatus(id, req.user);
  }

  // Public check-in endpoint via scanned QR or token
  @Post('check-in')
  async checkIn(@Body() body: any) {
    return this.attendanceService.submitAttendance(body);
  }

  // PRD 27.8 & 27.10: Input presensi manual khusus Sekretaris
  @Post('sessions/:id/manual')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async recordManual(@Param('id') id: string, @Body() body: any, @Req() req: any) {
    return this.attendanceService.recordManual(id, body, req.user);
  }

  // PRD 27.2: Koreksi status presensi khusus Sekretaris
  @Put('records/:id/correct')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async correctRecord(
    @Param('id') id: string,
    @Body() body: { status: string; notes?: string; correctionReason: string },
    @Req() req: any,
  ) {
    return this.attendanceService.correctAttendanceRecord(id, body, req.user);
  }
}
