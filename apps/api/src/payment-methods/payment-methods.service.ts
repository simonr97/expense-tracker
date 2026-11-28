import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentMethodDTO } from './dto/create-payment-method-dto';

@Injectable()
export class PaymentMethodsService {
  constructor(private readonly prisma: PrismaService) {}

  async createPaymentMethod(
    paymentMethod: CreatePaymentMethodDTO,
    userId: string,
  ) {
    const paymentMethodCreation = await this.prisma.paymentMethod.create({
      data: {
        name: paymentMethod.name,
        userId: userId,
      },
    });
    return paymentMethodCreation;
  }

  async getPaymentMethods(userId: string) {
    const paymentMethods = this.prisma.paymentMethod.findMany({
      where: { userId },
    });
    return paymentMethods;
  }
}
