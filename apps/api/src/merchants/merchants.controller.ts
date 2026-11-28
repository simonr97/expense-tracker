import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateMerchantsDTO } from './dto/create-merchants-dto';
import { MerchantsService } from './merchants.service';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/current-user.guard';

@Controller('merchants')
export class MerchantsController {
  constructor(private readonly merchant: MerchantsService) {}

  @Post()
  async createMerchant(
    @Body() dto: CreateMerchantsDTO,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.merchant.createMerchant(dto, user.id);
  }

  @Get()
  async getMerchants(@CurrentUser() user: AuthUser) {
    return await this.merchant.getMerchants(user.id);
  }
}
