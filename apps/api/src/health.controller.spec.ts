import { Test } from '@nestjs/testing';
import { ItemStatus } from '@foundhouse/shared';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns service health and shared enum value', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    const controller = moduleRef.get(HealthController);
    expect(controller.getHealth()).toEqual({
      status: 'ok',
      service: 'foundhouse-api',
      defaultItemStatus: ItemStatus.ACTIVE,
    });
  });
});
