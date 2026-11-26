import { Controller, Get, Put, Body, UseGuards, Req } from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('organization')
export class OrganizationController {
  constructor(private readonly orgService: OrganizationService) {}

  @Get()
  async getProfile() {
    return this.orgService.getProfile();
  }

  @Put()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  async updateProfile(@Body() body: any, @Req() req: any) {
    return this.orgService.updateProfile(body, req.user);
  }
}
