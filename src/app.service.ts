import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Welcome to Air Conditioner Store API!';
  }

  getHealth(): { status: string } {
    return { status: 'ok' };
  }
}