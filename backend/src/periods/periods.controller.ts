import { Controller, Get, Post, Put, Param, Body, UseGuards, Req } from '@nestjs/common';
import { PeriodsService } from './periods.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('periods')
export class PeriodsController {
  constructor(private readonly periodsService: PeriodsService) {}

  @Get()
  async findAll() {
    return this.periodsService.findAll();
  }

  @Get('active')
  async getActive() {
    return this.periodsService.getActivePeriod();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.periodsService.findOne(id);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async create(@Body() body: any, @Req() req: any) {
    return this.periodsService.create(body, req.user);
  }

  @Put(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async update(@Param('id') id: string, @Body() body: any, @Req() req: any) {
    return this.periodsService.update(id, body, req.user);
  }

  @Put(':id/activate')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async setActive(@Param('id') id: string, @Req() req: any) {
    return this.periodsService.setActive(id, req.user);
  }
}
