import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  const originalEnv = process.env;

  beforeEach(async () => {
    // The constructor refuses to start without these. Dummy values, no real secrets.
    process.env = {
      ...originalEnv,
      GOOGLE_CLIENT_ID: 'test-client-id.apps.googleusercontent.com',
      ALLOWED_EMAILS: 'allowed@example.com',
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        // Stand-in for the real PrismaService, so the test never touches a database.
        { provide: PrismaService, useValue: {} },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
