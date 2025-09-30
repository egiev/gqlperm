import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { GRAPHQL_PERMISSION_OPTIONS } from '../constants';
import { IS_PUBLIC_KEY } from '../decorators';
import { GraphqlPermissionOptions } from '../interfaces/graphql-permissions.interface';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    @Inject(Reflector) private reflector: Reflector,
    @Inject(GRAPHQL_PERMISSION_OPTIONS) private options: GraphqlPermissionOptions,
  ) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const isPlublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPlublic) return true;

    const ctx = GqlExecutionContext.create(context);

    const {
      headers: { permissions },
    } = ctx.getContext().req;
    const userPermissions: string[] = permissions.split(',') || [];

    // Build permission
    const {
      operation: { operation },
    } = ctx.getInfo();

    const methodName = ctx.getHandler().name;
    const permission = `${this.options.domain}.${operation}.${methodName}`;

    const hasPermission = userPermissions.includes(permission);

    if (!hasPermission) {
      throw new UnauthorizedException('You do not have permission to access this resource');
    }

    return true;
  }
}
