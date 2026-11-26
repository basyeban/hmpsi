import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { StructureService } from './structure.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('structure')
export class StructureController {
  constructor(private readonly structureService: StructureService) {}

  @Get()
  async findAll(@Query('periodId') periodId?: string) {
    return this.structureService.findAll(periodId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.structureService.findOne(id);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async create(@Body() body: any, @Req() req: any) {
    return this.structureService.create(body, req.user);
  }

  @Put(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async update(@Param('id') id: string, @Body() body: any, @Req() req: any) {
    return this.structureService.update(id, body, req.user);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async remove(@Param('id') id: string, @Req() req: any) {
    return this.structureService.remove(id, req.user);
  }
}
