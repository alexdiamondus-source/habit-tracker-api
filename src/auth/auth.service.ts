import { 
  ConflictException, 
  Injectable, 
  UnauthorizedException 
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

import { 
  AuthResponse, 
  AuthUserResponse, 
  JwtPayload
} from './types/auth-response.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const existingUser = await this.usersService.findByEmail(dto.email);

    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    // Bcrypt's 72-byte password limit is also reflected in the DTO validation.
    const saltRounds = Number(this.configService.get<string>('BCRYPT_SALT_ROUNDS', '12'));
    const passwordHash = await bcrypt.hash(dto.password, saltRounds);
    const user = await this.usersService.create({
      email: dto.email,
      name: dto.name,
      passwordHash,
    });

    return this.buildAuthResponse({ id: user.id, email: user.email, name: user.name });
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.usersService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Keep the same message for both missing users and bad passwords to avoid account enumeration.
    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return this.buildAuthResponse({ id: user.id, email: user.email, name: user.name });
  }

  private buildAuthResponse(user: AuthUserResponse): AuthResponse {
    const payload: JwtPayload = { sub: user.id, email: user.email, name: user.name };

    return {
      accessToken: this.jwtService.sign(payload),
      user,
    };
  }
}
