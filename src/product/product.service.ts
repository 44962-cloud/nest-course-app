import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  productFunc(): string {
    return 'hello from product service';
  }
  productFunc2(): string {
    return 'hello from product service 2';
  }
}
