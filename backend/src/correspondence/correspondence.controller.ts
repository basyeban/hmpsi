import { Controller, Get, Post, Put, Param, Body, UseGuards, Req } from '@nestjs/common';
import { CorrespondenceService } from './correspondence.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('correspondence')
export class CorrespondenceController {
  constructor(private readonly corrService: CorrespondenceService) {}

  @Get('incoming')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.SEKRETARIS)
  async getIncoming() {
    return this.corrService.getIncoming();
  }

  // PRD 27.8 & 27.10: Hanya Sekretaris yang berwenang mencatat surat masuk
  @Post('incoming')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async createIncoming(@Body() body: any, @Req() req: any) {
    return this.corrService.createIncoming(body, req.user);
  }

  // PRD 27.8 & 27.10: Hanya Sekretaris yang berwenang memperbarui surat masuk
  @Put('incoming/:id')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async updateIncoming(@Param('id') id: string, @Body() body: any, @Req() req: any) {
    return this.corrService.updateIncoming(id, body, req.user);
  }

  @Get('outgoing')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.SEKRETARIS)
  async getOutgoing() {
    return this.corrService.getOutgoing();
  }

  @Get('outgoing/generate-number')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async generateNumber() {
    return { letterNumber: this.corrService.generateNextLetterNumber() };
  }

  // PRD 27.8 & 27.10: Hanya Sekretaris yang berwenang menerbitkan surat keluar
  @Post('outgoing')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async createOutgoing(@Body() body: any, @Req() req: any) {
    return this.corrService.createOutgoing(body, req.user);
  }

  // PRD 27.8 & 27.10: Hanya Sekretaris yang berwenang mengubah surat keluar
  @Put('outgoing/:id')
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async updateOutgoing(@Param('id') id: string, @Body() body: any, @Req() req: any) {
    return this.corrService.updateOutgoing(id, body, req.user);
  }
}
