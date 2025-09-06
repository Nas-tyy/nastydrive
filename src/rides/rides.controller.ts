import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { RidesService } from './rides.service';

@Controller('rides')
export class RidesController {
  constructor(private svc: RidesService) {}

  @Post('estimate')
  async estimate(@Body() body: { pickup: any, dropoff: any, category?: string }) {
    return this.svc.estimate(body.pickup, body.dropoff, body.category);
  }

  @Post('request')
  async request(@Body() body: any) {
    return this.svc.requestRide(body);
  }

  // Passenger can cancel a searching ride
  @UseGuards(JwtAuthGuard)
  @Post('cancel')
  async cancel(@CurrentUser() user: any, @Body() body: { rideId: string }) {
    return this.svc.cancelRide(user, body.rideId);
  }

  // Driver accepts a ride
  @UseGuards(JwtAuthGuard)
  @Post('accept')
  async accept(@CurrentUser() user: any, @Body() body: { rideId: string, driverId?: string }) {
    return this.svc.acceptRide(user, body.rideId, body.driverId);
  }
}
