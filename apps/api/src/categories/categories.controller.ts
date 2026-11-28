import { Body, Controller, Get, Post } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDTO } from './dto/create-category-dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/current-user.guard';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Post()
  async createCategory(
    @Body() dto: CreateCategoryDTO,
    @CurrentUser() user: AuthUser,
  ) {
    return await this.categories.createCategory(dto, user.id);
  }

  @Get()
  async getCategories(@CurrentUser() user: AuthUser) {
    return await this.categories.getCategories(user.id);
  }
}
