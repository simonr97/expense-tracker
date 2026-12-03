import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { OAuth2Client, type TokenPayload } from 'google-auth-library';
import { PrismaService } from '../prisma/prisma.service';
import { AuthUser } from './current-user.guard';
import { randomBytes } from 'node:crypto';
import { hashSessionToken, MAX_SESSION_AGE_MS } from './session-token';

export interface GoogleProfile {
  sub: string;
  email: string;
  name?: string;
  picture?: string;
}

@Injectable()
export class AuthService {
  private readonly googleClientId: string;
  private readonly googleClient: OAuth2Client;
  private readonly allowedEmails: string[];

  constructor(private readonly prisma: PrismaService) {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId) throw new Error('GOOGLE_CLIENT_ID is required');
    this.googleClientId = clientId;
    this.googleClient = new OAuth2Client(this.googleClientId);

    // "A@x.com, b@y.com" -> ['a@x.com', 'b@y.com']. Parsed once at startup.
    this.allowedEmails = (process.env.ALLOWED_EMAILS ?? '')
      .split(',')
      .map((email) => email.trim().toLowerCase())
      .filter((email) => email.length > 0);
    // Fail closed: without a list nobody could log in, better to know at startup.
    if (this.allowedEmails.length === 0) {
      throw new Error('ALLOWED_EMAILS is required');
    }
  }

  async verifyGoogleToken(idToken: string): Promise<GoogleProfile> {
    let payload: TokenPayload | undefined;
    try {
      const ticket = await this.googleClient.verifyIdToken({
        idToken,
        audience: this.googleClientId,
      });
      payload = ticket.getPayload();
    } catch {
      throw new UnauthorizedException('Invalid Google token');
    }

    if (!payload?.email || payload.email_verified !== true) {
      throw new UnauthorizedException('Invalid Google token');
    }

    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
    };
  }

  async findOrCreateUser(profile: GoogleProfile): Promise<AuthUser> {
    // 0. Allowlist, checked on every login (not only on sign-up), so removing
    // someone from ALLOWED_EMAILS also blocks existing users.
    if (!this.allowedEmails.includes(profile.email.toLowerCase())) {
      throw new ForbiddenException('This account is not allowed');
    }

    // 1. Known Google account: refresh the profile data (it may have changed in Google).
    const bySub = await this.prisma.user.findUnique({
      where: { sub: profile.sub },
      select: { id: true },
    });
    if (bySub) {
      return this.prisma.user.update({
        where: { id: bySub.id },
        data: {
          email: profile.email,
          name: profile.name,
          picture: profile.picture,
        },
        select: { id: true, plan: true },
      });
    }

    // 2. Existing user created before Google login (backfill / seed): link it once.
    const byEmail = await this.prisma.user.findUnique({
      where: { email: profile.email },
      select: { id: true, sub: true },
    });
    if (byEmail) {
      // 2b. The email belongs to a different Google account (e.g. a recycled address).
      // Checked before any write, so the other account is left untouched.
      if (byEmail.sub !== null) {
        throw new UnauthorizedException('Invalid Google account');
      }
      return this.prisma.user.update({
        where: { id: byEmail.id },
        data: {
          sub: profile.sub,
          name: profile.name,
          picture: profile.picture,
        },
        select: { id: true, plan: true },
      });
    }

    // 3. New user.
    return this.prisma.user.create({
      data: {
        sub: profile.sub,
        email: profile.email,
        name: profile.name,
        picture: profile.picture,
        paymentMethods: {
          create: { name: 'Cash', isSystem: true },
        },
      },
      select: { id: true, plan: true },
    });
  }

  async createSession(userId: string): Promise<string> {
    const token = randomBytes(32).toString('base64url');
    const tokenHash = hashSessionToken(token);
    const now = new Date();
    const expireDate = new Date(now.getTime() + MAX_SESSION_AGE_MS);

    await this.prisma.session.create({
      data: {
        tokenHash: tokenHash,
        expiresAt: expireDate,
        lastSeenAt: now,
        userId: userId,
      },
    });

    return token;
  }

  async deleteSession(token: string): Promise<void> {
    const tokenHash = hashSessionToken(token);
    await this.prisma.session.deleteMany({
      where: {
        tokenHash: tokenHash,
      },
    });
  }
}
