import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDTO } from './dto/create-category-dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async createCategory(category: CreateCategoryDTO, userId: string) {
    const categoryCreation = await this.prisma.category.create({
      data: {
        name: category.name,
        color: category.color,
        icon: category.icon,
        userId: userId,
      },
    });
    return categoryCreation;
  }

  async getCategories(userId: string) {
    const categories = await this.prisma.category.findMany({
      where: { userId },
    });
    return categories;
  }
}
