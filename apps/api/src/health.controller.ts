import { Controller, Get } from '@nestjs/common';
import { ItemStatus } from '@foundhouse/shared';

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      service: 'foundhouse-api',
      defaultItemStatus: ItemStatus.ACTIVE,
    };
  }
}
