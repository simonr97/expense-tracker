import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreatePaymentMethodDTO } from './dto/create-payment-method-dto';
import { PaymentMethodsService } from './payment-methods.service';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/current-user.guard';

@Controller('payment-methods')
export class PaymentMethodsController {
  constructor(private readonly paymentMethods: PaymentMethodsService) {}

  @Post()
  async createPaymentMethod(
    @Body() dto: CreatePaymentMethodDTO,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.paymentMethods.createPaymentMethod(dto, user.id);
  }

  @Get()
  async getPaymentMethods(@CurrentUser() user: AuthUser) {
    return await this.paymentMethods.getPaymentMethods(user.id);
  }
}
