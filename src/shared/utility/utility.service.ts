import { Injectable } from '@nestjs/common';

@Injectable()
export class UtilityService {
  sharedFunc(): string {
    return 'use shared module';
  }
}
