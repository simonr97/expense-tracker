import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExpenseDTO } from './dto/create-expense-dto';
import { Prisma } from '../../generated/prisma/client';
import { UpdateExpenseDTO } from './dto/update-expense-dto';

const expenseRelations = {
  category: { select: { name: true, color: true, icon: true } },
  account: { select: { name: true } },
  merchant: { select: { name: true } },
  paymentMethod: { select: { name: true } },
} satisfies Prisma.ExpenseInclude;

@Injectable()
export class ExpensesService {
  constructor(private readonly prisma: PrismaService) {}

  private async assertOwnedReferences(
    userId: string,
    refs: {
      categoryId?: string;
      accountId?: string;
      merchantId?: string;
      paymentMethodId?: string;
    },
  ): Promise<void> {
    if (refs.categoryId) {
      const categoryFound = await this.prisma.category.count({
        where: { id: refs.categoryId, userId },
      });
      if (categoryFound === 0)
        throw new NotFoundException('Related category not found');
    }
    if (refs.accountId) {
      const accountFound = await this.prisma.account.count({
        where: { id: refs.accountId, userId },
      });
      if (accountFound === 0)
        throw new NotFoundException('Related account not found');
    }
    if (refs.merchantId) {
      const merchantFound = await this.prisma.merchant.count({
        where: { id: refs.merchantId, userId },
      });
      if (merchantFound === 0)
        throw new NotFoundException('Related merchant not found');
    }
    if (refs.paymentMethodId) {
      const paymentMethodFound = await this.prisma.paymentMethod.count({
        where: { id: refs.paymentMethodId, userId },
      });
      if (paymentMethodFound === 0)
        throw new NotFoundException('Related payment method not found');
    }
  }

  async createExpense(expense: CreateExpenseDTO, userId: string) {
    await this.assertOwnedReferences(userId, {
      categoryId: expense.categoryId,
      accountId: expense.accountId,
      merchantId: expense.merchantId,
      paymentMethodId: expense.paymentMethodId,
    });
    const expenseCreation = await this.prisma.expense.create({
      data: {
        description: expense.description,
        amount: expense.amount,
        notes: expense.notes,
        status: expense.status,
        currency: expense.currency,
        date: expense.date,
        categoryId: expense.categoryId,
        accountId: expense.accountId,
        merchantId: expense.merchantId,
        paymentMethodId: expense.paymentMethodId,
        userId: userId,
      },
    });
    return expenseCreation;
  }

  async getExpenses(userId: string) {
    const expenses = await this.prisma.expense.findMany({
      where: { userId },
      include: expenseRelations,
    });
    return expenses;
  }

  async getDateRange(userId: string) {
    const range = await this.prisma.expense.aggregate({
      where: { userId },
      _min: {
        date: true,
      },
      _max: {
        date: true,
      },
    });
    const fromatedRange = {
      min: range._min.date,
      max: range._max.date,
    };
    return fromatedRange;
  }

  async getExpensesByYearMonth(start: Date, end: Date, userId: string) {
    const where = { userId, date: { gte: start, lt: end } };
    const expensesFiltered = await this.prisma.expense.findMany({
      where: where,
      include: expenseRelations,
      orderBy: { date: 'desc' },
    });
    return expensesFiltered;
  }

  async deleteExpense(id: string, userId: string) {
    const deletedExpense = await this.prisma.expense.delete({
      where: { id: id, userId },
    });
    return deletedExpense;
  }

  async updateExpense(id: string, expense: UpdateExpenseDTO, userId: string) {
    await this.assertOwnedReferences(userId, {
      categoryId: expense.categoryId,
      accountId: expense.accountId,
      merchantId: expense.merchantId,
      paymentMethodId: expense.paymentMethodId,
    });
    const updatedExpense = await this.prisma.expense.update({
      where: { id, userId },
      data: {
        description: expense.description,
        amount: expense.amount,
        notes: expense.notes,
        status: expense.status,
        currency: expense.currency,
        date: expense.date,
        categoryId: expense.categoryId,
        accountId: expense.accountId,
        merchantId: expense.merchantId,
        paymentMethodId: expense.paymentMethodId,
      },
      include: expenseRelations,
    });
    return updatedExpense;
  }
}
