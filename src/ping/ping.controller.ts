import { Controller, Get } from '@nestjs/common';
import { PingService } from './ping.service';

@Controller('ping')
export class PingController {
  constructor(private readonly pingService: PingService) {}

  @Get() // /api/v1/ping
  getPing() {
    const pingResult = this.pingService.getPing();
    return {
      message: pingResult,
    };
  }
}
