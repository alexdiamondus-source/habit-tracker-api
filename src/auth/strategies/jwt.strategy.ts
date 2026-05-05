import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { RequestUser } from '../../common/types/request-user.type';
import { JwtPayload } from '../types/auth-response.type';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET', 'development-only-secret'),
    });
  }

  validate(payload: JwtPayload): RequestUser {
    // Only expose the fields controllers need; never attach the full user model to the request.
    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
    };
  }
}
