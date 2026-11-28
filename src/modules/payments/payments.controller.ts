import { Body, Controller, Get, Post, Query } from '@nestjs/common';

import { Public } from '@common/decorators';

import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Public()
  @Post('webhooks')
  async handleWebhook(@Body() body: unknown) {
    await this.paymentsService.handleWebhook(body);

    return { ok: true };
  }

  @Public()
  @Get('success')
  handleSuccess(@Query() query: Record<string, string>) {
    return { message: 'Payment successful', query };
  }

  @Public()
  @Get('failure')
  handleFailure(@Query() query: Record<string, string>) {
    return { message: 'Payment failed', query };
  }
}
