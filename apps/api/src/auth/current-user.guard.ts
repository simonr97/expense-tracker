import type { Request } from 'express';
import type { User } from '../../generated/prisma/client';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from './public.decorator';
import { AuthService } from './auth.service';
import { SESSION_COOKIE } from './session-token';

// What the guard attaches to the request: only what the API needs to know about the user.
export type AuthUser = Pick<User, 'id' | 'plan'>;

// Express request after the guard ran on a non-public route.
export interface AuthenticatedRequest extends Request {
  user?: AuthUser;
}

@Injectable()
export class CurrentUserGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authService: AuthService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean | undefined>(
      IS_PUBLIC_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    const sessionCookie: unknown = request.cookies[SESSION_COOKIE];
    if (typeof sessionCookie !== 'string')
      throw new UnauthorizedException('Not Authenticated');
    const user = await this.authService.validateSession(sessionCookie);
    request.user = user;
    return true;
  }
}
