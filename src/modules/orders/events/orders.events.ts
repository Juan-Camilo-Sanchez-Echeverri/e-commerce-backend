import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { PaymentNotification } from '@modules/payments/interfaces/payment-gateway.interface';
import { NotificationsService } from '@modules/notifications/notifications.service';
import { orderApproved } from '@modules/notifications/templates/email/order-approved';
import { ProductsService } from '@modules/products/products.service';

import { OrdersService } from '../orders.service';
import { OrderStatus } from '../schemas';

@Injectable()
export class OrdersEvents {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly productsService: ProductsService,
    private readonly notificationsService: NotificationsService,
  ) {}
  @OnEvent('payment.completed', { async: true })
  async handlePaymentCompletedEvent(payload: PaymentNotification) {
    const order = await this.ordersService.findOne(payload.reference);

    if (order.status === OrderStatus.PAID) return;

    if (payload.status === 'approved') {
      order.status = OrderStatus.PAID;
      order.paymentUrl = null;

      for (const item of order.items) {
        await this.productsService.updateStock(
          item.product._id.toString(),
          item.variant,
          item.size,
          -item.quantity,
        );
      }

      await this.ordersService.updateCouponUsage(order.coupon, order.email);

      await this.notificationsService.sendEmail({
        to: order.email,
        subject: '¡Tu pedido ha sido aprobado!',
        htmlContent: orderApproved(order),
      });
    }

    if (payload.status === 'in_process') order.status = OrderStatus.PROCESSING;

    if (payload.status === 'rejected') {
      await this.ordersService.removeCouponUsage(order.coupon, order.email);
      order.status = OrderStatus.REJECTED;
    }

    await order.save();
  }
}
