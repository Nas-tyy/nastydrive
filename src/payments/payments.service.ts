import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import { Repository } from 'typeorm';
import { Payment } from '../../entities/payment.entity';
import { InjectRepository } from '@nestjs/typeorm';

const stripe = new Stripe(process.env.STRIPE_SECRET || '', { apiVersion: '2022-11-15' });

@Injectable()
export class PaymentsService {
  constructor(@InjectRepository(Payment) private payments: Repository<Payment>) {}

  async createPaymentIntent(rideId: string, amount: number) {
    const cents = Math.round(amount * 100);
    const intent = await stripe.paymentIntents.create({
      amount: cents,
      currency: 'eur',
      payment_method_types: ['card'],
      description: `Ride ${rideId}`
    });
    const p = this.payments.create({ rideId, intentId: intent.id, status: 'REQUIRES_PAYMENT_METHOD' });
    await this.payments.save(p);
    return { client_secret: intent.client_secret, intent_id: intent.id };
  }

  async handleWebhook(payload: any) {
    const { type, data } = payload;
    return { received: true, type };
  }
}
