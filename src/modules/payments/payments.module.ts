import { Module } from '@nestjs/common';

import { PaymentGatewayFactory } from './payment-gateway.factory';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({
  controllers: [PaymentsController],
  providers: [PaymentGatewayFactory, PaymentsService],
  exports: [PaymentGatewayFactory, PaymentsService],
})
export class PaymentsModule {}
