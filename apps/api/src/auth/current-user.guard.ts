import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import type { User } from '../../generated/prisma/client';
import { IS_PUBLIC_KEY } from './public.decorator';
import { PrismaService } from '../prisma/prisma.service';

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
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean | undefined>(
      IS_PUBLIC_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (isPublic) return true;

    const email = process.env.AUTH_DEV_USER_EMAIL;
    if (!email) throw new UnauthorizedException('User Mail does not exist');

    const user: AuthUser | null = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true, plan: true },
    });
    if (!user) throw new UnauthorizedException('User Mail was not found');

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    request.user = user;
    return true;
  }
}
