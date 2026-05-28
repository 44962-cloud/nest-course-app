import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('/name')
  getname():string{
    return this.appService.getname();}
  @Get('/love')
  getlove():string{
    return this.appService.getlove();}
  @Get('/json')
  getJson(): object{
    return this.appService.getJson();
  }
  }

