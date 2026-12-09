import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDTO } from './dto/create-account-dto';

@Injectable()
export class AccountsService {
  constructor(private readonly prisma: PrismaService) {}

  async createAccount(account: CreateAccountDTO, userId: string) {
    const accountCreation = await this.prisma.account.create({
      data: {
        name: account.name,
        userId: userId,
      },
    });
    return accountCreation;
  }

  async getAccounts(userId: string) {
    const accounts = await this.prisma.account.findMany({
      where: { userId },
    });
    return accounts;
  }
}
