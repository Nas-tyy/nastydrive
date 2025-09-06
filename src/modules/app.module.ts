import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RidesModule } from '../rides/rides.module';
import { AuthModule } from '../auth/auth.module';
import { RealtimeModule } from '../realtime/realtime.module';
import { PaymentsModule } from '../payments/payments.module';
import { MatchingModule } from '../matching/matching.module';
import { User } from '../../entities/user.entity';
import { DriverProfile } from '../../entities/driver.entity';
import { Vehicle } from '../../entities/vehicle.entity';
import { Ride } from '../../entities/ride.entity';
import { PricingRule } from '../../entities/pricing.entity';
import { Payment } from '../../entities/payment.entity';
import { Rating } from '../../entities/rating.entity';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST || 'localhost',
      port: Number(process.env.POSTGRES_PORT || 5432),
      username: process.env.POSTGRES_USER || 'uber',
      password: process.env.POSTGRES_PASSWORD || 'uber',
      database: process.env.POSTGRES_DB || 'uberdb',
      entities: [User, DriverProfile, Vehicle, Ride, PricingRule, Payment, Rating],
      synchronize: true
    }),
    TypeOrmModule.forFeature([User, DriverProfile, Vehicle, Ride, PricingRule, Payment, Rating]),
    AuthModule,
    RidesModule,
    RealtimeModule,
    PaymentsModule,
    MatchingModule
  ],
})
export class AppModule {}
