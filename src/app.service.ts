import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  static getname() {
    throw new Error('Method not implemented.');
  }
  appService: any;
  getHello(): string {
    return 'I P Noob';
  }
  getname(): string{
    return 'Iboss';

  }
  getlove(): string{
    return 'cat';
  }
  getJson(): object{
    return{
      name:'Boss',
      surname:'Padpol',
      age:30,
      version : process.env.API_VERSION
    }
  }
}

