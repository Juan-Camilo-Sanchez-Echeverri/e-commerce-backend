import { CacheModuleOptions, CacheOptionsFactory } from '@nestjs/cache-manager';
import { createKeyvNonBlocking } from '@keyv/redis';
import type Keyv from 'keyv' with { 'resolution-mode': 'import' };

import { envs } from './envs';

export class RedisCacheConfig implements CacheOptionsFactory {
  createCacheOptions(): CacheModuleOptions {
    const keyvStore = createKeyvNonBlocking({
      password: envs.redisPassword,
      socket: {
        host: envs.redisHost,
        port: envs.redisPort,
      },
    });

    keyvStore.on('error', (error: unknown) => {
      console.error('Keyv Redis error:', error);
    });

    return {
      stores: [keyvStore as unknown as Keyv],
    };
  }
}
