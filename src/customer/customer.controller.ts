import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { PrismaService } from '../prisma.service';
//import { CreateCustomerDto } from './dto/create-customer.dto';
import { Customer } from '../generated/prisma/client';
import { createCustomerDto } from '../generated/nestjs-dto/customer/dto/create-customer.dto';
import { updateCustomerDto } from '../generated/nestjs-dto/customer/dto/update-customer.dto';
//import { UpdateCustomerDto } from './dto/update-customer.dto';
//import { Customer } from './entities/customer.entity';

@Controller('customer')
export class CustomerController {
  constructor(private readonly prismaService: PrismaService) {}

  @Post()
  async create(@Body() customerdata: createCustomerDto): Promise<Customer> {
    return this.prismaService.customer.create({
      data: customerdata,
    });
  }

  @Get()
  async findAll(): Promise<Customer[]> {
    return this.prismaService.customer.findMany();
  }

  @Get(':id')
  async findOne(@Param('id') id: string):Promise<Customer | null> {
    return this.prismaService.customer.findUnique({
      where:{
        id:Number(id)
      }
    });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCustomerDto: updateCustomerDto) {
    //return this.customerService.update(+id, updateCustomerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    //return this.customerService.remove(+id);
  }
}
