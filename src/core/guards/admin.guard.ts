import { UsersService } from './../../presentation/users/users.service';
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { UnauthorizedRequestException } from 'src/core/common/exceptions/exceptions';
import { IS_ADMIN_KEY } from '../decorators/admin.decorator';
import { Role } from '../common/enums/user.roles.enum';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isAdmin = this.reflector.getAllAndOverride<boolean>(IS_ADMIN_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!isAdmin) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedRequestException();
    }
    try {
      const payload = await this.jwtService.verifyAsync(token);
      const user = await this.usersService.getUserProfile(payload.id);
      if (!user) {
        throw new UnauthorizedRequestException();
      }

      if (user.role === Role.ADMIN && isAdmin) {
        request['user'] = payload;
      } else {
        throw new UnauthorizedRequestException();
      }
    } catch {
      throw new UnauthorizedRequestException();
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
