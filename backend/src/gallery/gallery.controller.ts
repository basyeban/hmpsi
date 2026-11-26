import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { GalleryService } from './gallery.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('gallery')
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  @Get()
  async findAll(
    @Query('periodId') periodId?: string,
    @Query('category') category?: string,
    @Query('album') album?: string,
    @Query('status') status?: string,
  ) {
    return this.galleryService.findAll({ periodId, category, album, status });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.galleryService.findOne(id);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async create(@Body() body: any, @Req() req: any) {
    return this.galleryService.create(body, req.user);
  }

  // PRD 27.7: Edit gallery item
  @Put(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async update(@Param('id') id: string, @Body() body: any, @Req() req: any) {
    return this.galleryService.update(id, body, req.user);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async remove(@Param('id') id: string, @Req() req: any) {
    return this.galleryService.remove(id, req.user);
  }
}
