import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMerchantsDTO } from './dto/create-merchants-dto';

@Injectable()
export class MerchantsService {
  constructor(private readonly prisma: PrismaService) {}

  async createMerchant(merchant: CreateMerchantsDTO, userId: string) {
    const merchantCreation = await this.prisma.merchant.create({
      data: {
        name: merchant.name,
        userId: userId,
      },
    });
    return merchantCreation;
  }

  async getMerchants(userId: string) {
    const merchants = this.prisma.merchant.findMany({
      where: { userId },
    });
    return merchants;
  }
}
