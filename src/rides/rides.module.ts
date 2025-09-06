import { Module } from '@nestjs/common';
import { RidesController } from './rides.controller';
import { RidesService } from './rides.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ride } from '../../entities/ride.entity';
import { PricingRule } from '../../entities/pricing.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ride, PricingRule])],
  controllers: [RidesController],
  providers: [RidesService]
})
export class RidesModule {}
