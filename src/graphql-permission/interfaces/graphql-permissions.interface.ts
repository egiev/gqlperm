import { InjectionToken, OptionalFactoryDependency } from '@nestjs/common';

export interface GraphqlPermissionOptions {
  domain: string;
}

export interface GraphqlPermissionAsyncOptions {
  useFactory: (...args: unknown[]) => Promise<GraphqlPermissionOptions> | GraphqlPermissionOptions;
  inject?: (InjectionToken | OptionalFactoryDependency)[];
}
