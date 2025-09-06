import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Ride } from '../../entities/ride.entity';
import { PricingRule } from '../../entities/pricing.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class RidesService {
  constructor(
    @InjectRepository(Ride) private rides: Repository<Ride>,
    @InjectRepository(PricingRule) private pricing: Repository<PricingRule>
  ) {}

  async estimate(pickup: {lat:number,lng:number}, dropoff: {lat:number,lng:number}, category='eco') {
    const dx = pickup.lat - dropoff.lat;
    const dy = pickup.lng - dropoff.lng;
    const km = Math.sqrt(dx*dx + dy*dy) * 111;
    const rule = await this.pricing.findOneBy({ city: 'default' }) || { base: 2, per_km: 1.2, per_min: 0.3, min_fare: 4 };
    const price = Math.max(rule.min_fare, rule.base + km*rule.per_km);
    return { distance_km: +(km.toFixed(2)), price: +(price.toFixed(2)), eta_minutes: Math.max(3, Math.round(km/0.5*2)) };
  }

  async requestRide(payload: any) {
    const r = this.rides.create({ ...payload, status: 'SEARCHING' });
    return this.rides.save(r);
  }


async cancelRide(user: any, rideId: string) {
  const r = await this.rides.findOneBy({ id: rideId });
  if (!r) return { error: 'not_found' };
  if (r.status !== 'SEARCHING') return { error: 'cannot_cancel' };
  // simple permission: passenger who created or admin
  if (r.passengerId !== user.sub && user.role !== 'ADMIN') return { error: 'forbidden' };
  r.status = 'CANCELLED';
  await this.rides.save(r);
  return { ok: true, ride: r };
}

async acceptRide(user: any, rideId: string, driverId?: string) {
  const r = await this.rides.findOneBy({ id: rideId });
  if (!r) return { error: 'not_found' };
  if (r.status !== 'SEARCHING') return { error: 'cannot_accept' };
  // mark driver and change status
  r.driverId = driverId || user.sub || 'driver-temp';
  r.status = 'ONGOING';
  await this.rides.save(r);
  return { ok: true, ride: r };
}
}
