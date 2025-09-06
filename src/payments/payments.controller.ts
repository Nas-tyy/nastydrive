import { Controller, Post, Body } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private svc: PaymentsService) {}

  @Post('create-intent')
  async createIntent(@Body() body: { rideId: string, amount: number }) {
    return this.svc.createPaymentIntent(body.rideId, body.amount);
  }

  @Post('webhook')
  async webhook(@Body() body: any) {
    return this.svc.handleWebhook(body);
  }
}
