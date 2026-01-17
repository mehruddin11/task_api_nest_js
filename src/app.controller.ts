import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  // constructor injection
  constructor(private readonly appService: AppService) {}

  // get method for root route
  @Get()
  getHello() {
    return this.appService.getHello();
  }
}
