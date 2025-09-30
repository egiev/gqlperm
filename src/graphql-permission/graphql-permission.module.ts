import { DynamicModule, Module, Provider } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { GRAPHQL_PERMISSION_OPTIONS } from './constants';
import { AuthGuard, PermissionGuard } from './guards';
import { GraphqlPermissionAsyncOptions, GraphqlPermissionOptions } from './interfaces';

@Module({})
export class GraphqlPermissionModule {
  static forRoot(options: GraphqlPermissionOptions): DynamicModule {
    const domainProvider: Provider = {
      provide: GRAPHQL_PERMISSION_OPTIONS,
      useValue: options,
    };

    return {
      module: GraphqlPermissionModule,
      providers: [
        domainProvider,
        { provide: APP_GUARD, useClass: AuthGuard },
        { provide: APP_GUARD, useClass: PermissionGuard },
      ],
      exports: [],
    };
  }

  static forRootAsync(options: GraphqlPermissionAsyncOptions): DynamicModule {
    const domainProvider: Provider = {
      provide: GRAPHQL_PERMISSION_OPTIONS,
      useFactory: options.useFactory,
      inject: options.inject || [],
    };

    return {
      module: GraphqlPermissionModule,
      providers: [
        domainProvider,
        { provide: APP_GUARD, useClass: AuthGuard },
        { provide: APP_GUARD, useClass: PermissionGuard },
      ],
      exports: [],
    };
  }
}
