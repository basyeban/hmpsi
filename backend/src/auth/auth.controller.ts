import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Role } from '../common/enums/role.enum';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: { email: string; role?: Role }) {
    return this.authService.login(body.email, body.role);
  }

  @Get('me')
  async getProfile(@Req() req: any) {
    const authHeader = req.headers.authorization;
    const user = await this.authService.validateUserToken(authHeader);
    return user || { authenticated: false };
  }
}
