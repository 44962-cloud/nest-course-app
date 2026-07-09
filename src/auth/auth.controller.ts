
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma.service';
//import { CreateCustomerDto } from './dto/create-customer.dto';
import { User } from '../generated/prisma/client'; 
import { createUserDto } from '../generated/nestjs-dto/user/dto/create-user.dto';
import { updateUserDto } from '../generated/nestjs-dto/user/dto/update-user.dto';
//import { UpdateCustomerDto } from './dto/update-customer.dto';
//import { Customer } from './entities/customer.entity';

@Controller('auth')
export class AuthController {
  constructor(private readonly prismaService: PrismaService) {}

  @Post()
  async create(@Body() userdata: createUserDto): Promise<User> {
    return this.prismaService.user.create({
      data: userdata,
    });
}
@Get()
async findAll(): Promise<User[]>{
    return this.prismaService.user.findMany({});
}
}
