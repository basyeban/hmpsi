import { Controller, Get, Post, Put, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { FinanceService } from './finance.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Get('overview')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.BENDAHARA)
  async getOverview() {
    return this.financeService.getOverview();
  }

  @Get('transactions')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.BENDAHARA)
  async getTransactions(
    @Query('type') type?: string,
    @Query('category') category?: string,
    @Query('status') status?: string,
  ) {
    return this.financeService.getTransactions({ type, category, status });
  }

  @Post('transactions')
  @UseGuards(RolesGuard)
  @Roles(Role.BENDAHARA)
  async createTransaction(@Body() body: any, @Req() req: any) {
    return this.financeService.createTransaction(body, req.user);
  }

  @Put('transactions/:id/cancel')
  @UseGuards(RolesGuard)
  @Roles(Role.BENDAHARA)
  async cancelTransaction(
    @Param('id') id: string,
    @Body('reason') reason: string,
    @Req() req: any,
  ) {
    return this.financeService.cancelTransaction(id, reason, req.user);
  }
}
