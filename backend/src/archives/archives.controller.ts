import { Controller, Get, Post, Query, Body, UseGuards, Req } from '@nestjs/common';
import { ArchivesService } from './archives.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('archives')
export class ArchivesController {
  constructor(private readonly archivesService: ArchivesService) {}

  @Get()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.SEKRETARIS, Role.BENDAHARA)
  async findAll(@Query('periodId') periodId?: string) {
    return this.archivesService.findAll(periodId);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS, Role.ADMIN)
  async create(@Body() body: any, @Req() req: any) {
    return this.archivesService.create(body, req.user);
  }
}
