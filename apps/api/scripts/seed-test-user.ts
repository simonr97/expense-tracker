import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  const email = process.env.TEST_USER_EMAIL?.trim();
  if (!email) throw new Error('TEST_USER_EMAIL is required');

  const result = await prisma.$transaction(
    async (tx) => {
      const user = await tx.user.upsert({
        where: {
          email: email,
        },
        update: {
          plan: 'FREE',
        },
        create: {
          email: email,
          plan: 'FREE',
        },
      });
      const payment = await tx.paymentMethod.upsert({
        where: {
          userId_name: { userId: user.id, name: 'Cash' },
        },
        update: {},
        create: {
          name: 'Cash',
          isSystem: true,
          userId: user.id,
        },
      });
      return { userId: user.id, cashId: payment.id };
    },
    {
      // Neon's free plan suspends idle compute; the first connection can take a few seconds.
      maxWait: 15_000, // time to wait for the transaction to start
      timeout: 30_000, // time the whole transaction may take
    },
  );
  console.log(result);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
