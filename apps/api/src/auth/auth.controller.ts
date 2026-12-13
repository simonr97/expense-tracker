import type { Request, Response } from 'express';
import type { AuthUser } from './current-user.guard';
import type { AuthProfile } from './auth.service';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { GoogleLoginDTO } from './dto/google-login-dto';
import { Public } from './public.decorator';
import { COOKIE_OPTIONS, SESSION_COOKIE } from './session-token';
import { CurrentUser } from './current-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('google')
  async googleLogin(
    @Body() dto: GoogleLoginDTO,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthProfile> {
    const googleUser = await this.authService.verifyGoogleToken(dto.credential);
    const user = await this.authService.findOrCreateUser(googleUser);
    const sessionToken = await this.authService.createSession(user.id);
    res.cookie(SESSION_COOKIE, sessionToken, COOKIE_OPTIONS);
    return await this.authService.getProfile(user.id);
  }

  @Public()
  @Post('logout')
  @HttpCode(204)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<void> {
    const sessionCookie: unknown = req.cookies[SESSION_COOKIE];
    if (typeof sessionCookie === 'string') {
      await this.authService.deleteSession(sessionCookie);
    }
    res.clearCookie(SESSION_COOKIE, COOKIE_OPTIONS);
  }

  @Get('me')
  async me(@CurrentUser() user: AuthUser): Promise<AuthProfile> {
    return await this.authService.getProfile(user.id);
  }
}
