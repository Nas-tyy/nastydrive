import { Controller, Post, Body } from '@nestjs/common';
import { MatchingService } from './matching.service';

@Controller('match')
export class MatchingController {
  constructor(private svc: MatchingService) {}

  @Post('find-driver')
  async find(@Body() body: { pickup: any, category?: string }) {
    const driver = this.svc.findBestDriver(body.pickup, body.category || 'eco');
    if (!driver) return { error: 'no_driver' };
    return { assigned: driver };
  }
}
