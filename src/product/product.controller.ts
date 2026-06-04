import { Controller,Get} from '@nestjs/common';
import { ProductService } from './product.service';
import { UtilityService } from '../shared/utility/utility.service';
@Controller('product')
export class ProductController {
  constructor( private readonly productService: ProductService, 
    private readonly utilityService: UtilityService ) {}
  @Get('/shared')
  getShared(): string {
    return this.utilityService.sharedFunc();
  }
  @Get()
  getProduct(): string {
    return this.productService.productFunc();
  }
  @Get('/func2')
  getProduct2(): string {
    return this.productService.productFunc2();
  }
}
