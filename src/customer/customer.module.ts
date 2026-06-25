import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CustomerController } from './customer.controller';

@Module({
  controllers: [CustomerController],
  providers: [PrismaService],
})
export class CustomerModule {}
