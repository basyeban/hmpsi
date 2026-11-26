import { Module, MiddlewareConsumer, NestMiddleware, Injectable } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly authService: AuthService) {}

  async use(req: any, res: any, next: () => void) {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const user = await this.authService.validateUserToken(authHeader);
      if (user) {
        req.user = user;
      }
    }
    next();
  }
}

@Module({
  controllers: [AuthController],
  providers: [AuthService, AuthMiddleware],
  exports: [AuthService, AuthMiddleware],
})
export class AuthModule {}
