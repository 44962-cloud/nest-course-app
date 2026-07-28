import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { UtilityModule } from '../shared/utility/utility.module';
import { PrismaService } from '../prisma.service';
@Module({
  controllers: [ProductController],
  providers: [ProductService, PrismaService],
  imports: [UtilityModule]
})
export class ProductModule {}
