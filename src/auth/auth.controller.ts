import {
  Body,
  Controller,
  Post
} from '@nestjs/common';

import { 
  ApiCreatedResponse, 
  ApiOkResponse, 
  ApiTags 
} from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthResponse } from './types/auth-response.type';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  // Controllers only translate HTTP input to service calls; auth decisions live in the service layer.
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiCreatedResponse({ description: 'Registers a user and returns a JWT.' })
  register(@Body() dto: RegisterDto): Promise<AuthResponse> {
    return this.authService.register(dto);
  }

  @Post('login')
  @ApiOkResponse({ description: 'Authenticates a user and returns a JWT.' })
  login(@Body() dto: LoginDto): Promise<AuthResponse> {
    return this.authService.login(dto);
  }
}
