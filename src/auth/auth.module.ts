import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from'../prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
@Module({
  imports: [
  JwtModule.register({
  signOptions: { expiresIn: '1d' }
  }),PassportModule,
  ],
  controllers: [AuthController],
  providers: [PrismaService, AuthService,JwtStrategy]
  })
  export class AuthModule {}