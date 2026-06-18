import { Injectable } from '@nestjs/common';

@Injectable()
export class GlobalHelperService {
    globalFunc(): string{
        return 'hi from global';
    }
}
