import { Controller, Get, Query } from '@nestjs/common';
import { SummaryService } from './summary.service';
import { CurrentUser } from '../auth/current-user.decorator';
import {
  argentinaMonthRange,
  previousMonthRange,
} from '../common/argentina-date';
import { YearMonthQueryDTO } from '../common/year-month-query.dto';
import type { AuthUser } from '../auth/current-user.guard';

@Controller('summary')
export class SummaryController {
  constructor(private readonly summary: SummaryService) {}

  @Get()
  async getCardSummary(
    @Query() query: YearMonthQueryDTO,
    @CurrentUser() user: AuthUser,
  ) {
    const currentMonth = argentinaMonthRange(query.yearMonth);
    const previousMonth = previousMonthRange(query.yearMonth);
    return await this.summary.getCardSummary(
      currentMonth,
      previousMonth,
      user.id,
    );
  }
}
