import { Reflector } from '@nestjs/core';
import { CurrentUserGuard } from './current-user.guard';
import { PrismaService } from '../prisma/prisma.service';

describe('CurrentUserGuard', () => {
  it('should be defined', () => {
    // Empty Prisma stub: enough to build the guard, no database.
    const guard = new CurrentUserGuard(new Reflector(), {} as PrismaService);
    expect(guard).toBeDefined();
  });
});
