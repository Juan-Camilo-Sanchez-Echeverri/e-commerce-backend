export interface PaymentItem {
  id: string;
  title: string;
  quantity: number;
  unitPrice: number;
}

export type PaymentStatus =
  'approved' | 'pending' | 'in_process' | 'rejected' | 'cancelled';

export interface PaymentNotification {
  reference: string;
  status: PaymentStatus;
  gateway: string;
  raw: unknown;
}

export interface PaymentGateway {
  readonly name: string;

  createCheckout(
    items: PaymentItem[],
    externalReference: string,
  ): Promise<string>;

  handleWebhook(payload: unknown): Promise<PaymentNotification | null>;
}
