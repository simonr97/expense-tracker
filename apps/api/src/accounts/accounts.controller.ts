import { Body, Controller, Get, Post } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { CreateAccountDTO } from './dto/create-account-dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/current-user.guard';

@Controller('accounts')
export class AccountsController {
  constructor(private readonly accounts: AccountsService) {}

  @Post()
  async createAccount(
    @Body() dto: CreateAccountDTO,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.accounts.createAccount(dto, user.id);
  }

  @Get()
  async getAccounts(@CurrentUser() user: AuthUser) {
    return await this.accounts.getAccounts(user.id);
  }
}
