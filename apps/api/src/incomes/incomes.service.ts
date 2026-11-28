import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIncomeDTO } from './dto/create-income-dto';

@Injectable()
export class IncomesService {
  constructor(private readonly prisma: PrismaService) {}

  // The account sent in the body must belong to the same user (the database only checks it exists).
  private async assertOwnedAccount(userId: string, accountId?: string) {
    if (!accountId) return;
    const accountFound = await this.prisma.account.count({
      where: { id: accountId, userId },
    });
    if (accountFound === 0)
      throw new NotFoundException('Related account not found');
  }

  async createIncome(income: CreateIncomeDTO, userId: string) {
    await this.assertOwnedAccount(userId, income.accountId);
    const incomeCreation = await this.prisma.income.create({
      data: {
        description: income.description,
        amount: income.amount,
        date: income.date,
        currency: income.currency,
        accountId: income.accountId,
        userId: userId,
      },
    });
    return incomeCreation;
  }

  async getIncome(userId: string) {
    const incomes = this.prisma.income.findMany({
      where: { userId },
    });
    return incomes;
  }
}
