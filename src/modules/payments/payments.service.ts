import { Injectable, Logger } from '@nestjs/common';

import {
  PaymentItem,
  PaymentNotification,
} from './interfaces/payment-gateway.interface';
import { PaymentGatewayFactory } from './payment-gateway.factory';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(private readonly gatewayFactory: PaymentGatewayFactory) {}

  async create(items: PaymentItem[], orderId: string): Promise<string | null> {
    const gateway = this.gatewayFactory.getDefault();

    if (!gateway) {
      this.logger.warn(
        `No payment gateway registered; order ${orderId} is created without a payment URL`,
      );

      return null;
    }

    return gateway.createCheckout(items, orderId);
  }

  async handleWebhook(payload: unknown): Promise<PaymentNotification | null> {
    const gateway = this.gatewayFactory.getDefault();

    if (!gateway) {
      this.logger.warn('No payment gateway registered; webhook ignored');

      return null;
    }

    return gateway.handleWebhook(payload);
  }
}
