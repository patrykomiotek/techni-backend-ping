import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // private readonly appService: AppService;

  // constructor() {
  //   this.appService = new AppService();
  // }

  @Get() // -> GET /api/v1/
  getHello(): string {
    return this.appService.getHello();
  }
}
