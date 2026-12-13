import { Body, Controller, Post, Get } from '@nestjs/common';
import { IncomesService } from './incomes.service';
import { CreateIncomeDTO } from './dto/create-income-dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/current-user.guard';

@Controller('incomes')
export class IncomesController {
  constructor(private readonly incomes: IncomesService) {}

  @Post()
  async createIncomes(
    @Body() dto: CreateIncomeDTO,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.incomes.createIncome(dto, user.id);
  }

  @Get()
  async getIncomes(@CurrentUser() user: AuthUser) {
    return await this.incomes.getIncome(user.id);
  }
}
