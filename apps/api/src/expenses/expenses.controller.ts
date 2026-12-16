import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateExpenseDTO } from './dto/create-expense-dto';
import { ExpensesService } from './expenses.service';
import { YearMonthQueryDTO } from '../common/year-month-query.dto';
import { argentinaMonthRange } from '../common/argentina-date';
import { UpdateExpenseDTO } from './dto/update-expense-dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/current-user.guard';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expenses: ExpensesService) {}

  @Post()
  async createExpense(
    @Body() dto: CreateExpenseDTO,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.expenses.createExpense(dto, user.id);
  }

  @Get()
  async getExpenses(@CurrentUser() user: AuthUser) {
    return await this.expenses.getExpenses(user.id);
  }

  @Get('date-range')
  async getDateRange(@CurrentUser() user: AuthUser) {
    return await this.expenses.getDateRange(user.id);
  }

  @Get('by-year-month')
  async getExpensesByYearMonth(
    @Query() query: YearMonthQueryDTO,
    @CurrentUser() user: AuthUser,
  ) {
    const { start, end } = argentinaMonthRange(query.yearMonth);
    return await this.expenses.getExpensesByYearMonth(start, end, user.id);
  }

  @Delete(':id')
  async deleteExpense(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.expenses.deleteExpense(id, user.id);
  }

  @Patch(':id')
  async updateExpense(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateExpenseDTO,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.expenses.updateExpense(id, dto, user.id);
  }
}
