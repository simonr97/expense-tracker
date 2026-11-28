import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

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
      const account = await tx.account.updateMany({
        where: { userId: null },
        data: {
          userId: user.id,
        },
      });
      const category = await tx.category.updateMany({
        where: { userId: null },
        data: {
          userId: user.id,
        },
      });
      const expense = await tx.expense.updateMany({
        where: { userId: null },
        data: {
          userId: user.id,
        },
      });
      const income = await tx.income.updateMany({
        where: { userId: null },
        data: {
          userId: user.id,
        },
      });
      const merchant = await tx.merchant.updateMany({
        where: { userId: null },
        data: {
          userId: user.id,
        },
      });
      const paymentMethod = await tx.paymentMethod.updateMany({
        where: { userId: null },
        data: {
          userId: user.id,
        },
      });
      const pending = {
        account: await tx.account.count({ where: { userId: null } }),
        category: await tx.category.count({ where: { userId: null } }),
        expense: await tx.expense.count({ where: { userId: null } }),
        income: await tx.income.count({ where: { userId: null } }),
        merchant: await tx.merchant.count({ where: { userId: null } }),
        paymentMethod: await tx.paymentMethod.count({
          where: { userId: null },
        }),
      };
      const isUserPending = Object.entries(pending).filter(([, n]) => n > 0);
      if (isUserPending.length > 0) {
        throw new Error(
          `Rows without an owner: ${JSON.stringify(Object.fromEntries(isUserPending))}`,
        );
      }
      return {
        userId: user.id,
        assigned: {
          account: account.count,
          category: category.count,
          expense: expense.count,
          income: income.count,
          merchant: merchant.count,
          paymentMethod: paymentMethod.count,
        },
      };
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
