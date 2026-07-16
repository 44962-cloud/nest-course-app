
import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode,Request,UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma.service';
import {hash,genSalt} from 'bcrypt';
//import { CreateCustomerDto } from './dto/create-customer.dto';
import { SignInDto } from './dto/signin.dto';
import { User } from '../generated/prisma/client'; 
import { createUserDto } from '../generated/nestjs-dto/user/dto/create-user.dto';
import { updateUserDto } from '../generated/nestjs-dto/user/dto/update-user.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { from } from 'rxjs';
//import { UpdateCustomerDto } from './dto/update-customer.dto';
//import { Customer } from './entities/customer.entity';
@Controller({
  path: 'auth',
  version: '1',
  })
  export class AuthController {
  constructor(
  private readonly authService: AuthService
  ) {}
  @Post('signup')
  @HttpCode(201)
  async create(@Body() userData: createUserDto): Promise<User | any> {
  await this.authService.signUp(userData);
  return { message: "registration success" };
  }
  @Post('signin')
  @HttpCode(200)
  async login(@Body() signInData: SignInDto) {
  return await this.authService.signIn(signInData);
  }
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Request() req: any) {
  return await this.authService.getProfile(req.user.username);
  }
  }
/*@Controller('auth')
export class authController {
  constructor(private readonly prismaService: PrismaService) {}

  @Post()
  async create(@Body() userdata: createUserDto): Promise<User> {
    const salt = await genSalt(12);
    const hashPassword = await hash(userdata.password, salt);
    return this.prismaService.user.create({
      data: {
        username: userdata.username,
        email: userdata.email,
        password: hashPassword
      }
    });
}}

/*@Get()
async findAll(): Promise<User[]>{
    return this.prismaService.user.findMany({});
}
@Delete(':username')
async remove(@Param('username') username:string) {
    return this.prismaService.user.delete({
        where: { username:username},
    })
}*/

