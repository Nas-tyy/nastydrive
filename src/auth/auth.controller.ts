import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private svc: AuthService) {}

  @Post('register')
  async register(@Body() body: { phone: string, password: string }) {
    const user = await this.svc.register(body.phone, body.password);
    return { id: user.id, phone: user.phone };
  }

  @Post('login')
  async login(@Body() body: { phone: string, password: string }) {
    const user = await this.svc.validate(body.phone, body.password);
    if (!user) throw new HttpException('Invalid creds', HttpStatus.UNAUTHORIZED);
    const token = this.svc.signJwt(user);
    return { token };
  }
}
