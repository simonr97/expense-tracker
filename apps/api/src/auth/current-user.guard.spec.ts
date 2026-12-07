import { Reflector } from '@nestjs/core';
import { CurrentUserGuard } from './current-user.guard';
import { AuthService } from './auth.service';

describe('CurrentUserGuard', () => {
  it('should be defined', () => {
    // Empty AuthService stub: enough to build the guard, no database or Google.
    const guard = new CurrentUserGuard(new Reflector(), {} as AuthService);
    expect(guard).toBeDefined();
  });
});
