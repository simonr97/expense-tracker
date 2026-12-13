import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Prisma, PrismaClient } from '../generated/prisma/client';

// Tables whose rows belong to a user. Fixed list: these names go into the SQL text
// (identifiers can't be query parameters), so they must never come from input.
const OWNED_TABLES = [
  'Account',
  'Category',
  'Merchant',
  'PaymentMethod',
  'Expense',
  'Income',
] as const;

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  const email = process.env.OWNER_EMAIL?.trim();
  if (!email) throw new Error('OWNER_EMAIL is required');

  const result = await prisma.$transaction(
    async (tx) => {
      const user = await tx.user.upsert({
        where: {
          email: email,
        },
        update: {
          plan: 'PRO',
        },
        create: {
          email: email,
          plan: 'PRO',
        },
      });
      // Raw SQL on purpose: this script runs on databases that are still before the
      // "userId required" migration (phase 3), where userId can be NULL. The generated
      // Prisma client already types userId as required, so it can't express "userId IS NULL".
      // Only ownerless rows are touched, so other users' data is never reassigned.
      const assigned: Record<string, number> = {};
      const pending: Record<string, number> = {};
      for (const table of OWNED_TABLES) {
        assigned[table] = await tx.$executeRaw`
          UPDATE ${Prisma.raw(`"${table}"`)} SET "userId" = ${user.id} WHERE "userId" IS NULL`;
        const [{ count }] = await tx.$queryRaw<{ count: number }[]>`
          SELECT COUNT(*)::int AS count FROM ${Prisma.raw(`"${table}"`)} WHERE "userId" IS NULL`;
        pending[table] = count;
      }

      const leftovers = Object.entries(pending).filter(([, n]) => n > 0);
      if (leftovers.length > 0) {
        throw new Error(
          `Rows without an owner: ${JSON.stringify(Object.fromEntries(leftovers))}`,
        );
      }
      return { userId: user.id, assigned };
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
