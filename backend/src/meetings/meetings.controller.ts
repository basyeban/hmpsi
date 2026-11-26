import { Controller, Get, Post, Param, Body, UseGuards, Req } from '@nestjs/common';
import { MeetingsService } from './meetings.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('meetings')
export class MeetingsController {
  constructor(private readonly meetingsService: MeetingsService) {}

  @Get()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.SEKRETARIS)
  async findAll() {
    return this.meetingsService.findAll();
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.SEKRETARIS)
  async findOne(@Param('id') id: string) {
    return this.meetingsService.findOne(id);
  }

  // PRD 27.8 & 27.10: Hanya Sekretaris yang mengelola notulensi rapat
  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.SEKRETARIS)
  async create(@Body() body: any, @Req() req: any) {
    return this.meetingsService.create(body, req.user);
  }
}
