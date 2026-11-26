import { Controller, Get, Put, Param, Body, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async findAll() {
    return this.usersService.findAll();
  }

  @Put(':id/role')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async updateRole(@Param('id') id: string, @Body('role') role: string, @Req() req: any) {
    return this.usersService.updateUserRole(id, role, req.user);
  }

  @Put(':id/toggle-active')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async toggleActive(@Param('id') id: string, @Req() req: any) {
    return this.usersService.toggleActive(id, req.user);
  }
}
