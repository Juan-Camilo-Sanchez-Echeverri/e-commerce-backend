import { Injectable, NotFoundException } from '@nestjs/common';

import { PaymentGateway } from './interfaces/payment-gateway.interface';

@Injectable()
export class PaymentGatewayFactory {
  private readonly gateways = new Map<string, PaymentGateway>();

  register(gateway: PaymentGateway): void {
    if (this.gateways.has(gateway.name)) {
      throw new Error(
        `Payment gateway "${gateway.name}" is already registered`,
      );
    }

    this.gateways.set(gateway.name, gateway);
  }

  get(name: string): PaymentGateway {
    const gateway = this.gateways.get(name);

    if (!gateway) {
      throw new NotFoundException(
        `Payment gateway "${name}" is not registered`,
      );
    }

    return gateway;
  }

  getDefault(): PaymentGateway | undefined {
    const [gateway] = this.gateways.values();

    return gateway;
  }

  isConfigured(): boolean {
    return this.gateways.size > 0;
  }
}
