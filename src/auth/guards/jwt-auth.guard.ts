import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
// Named guard keeps protected controllers readable and hides Passport wiring from feature modules.
export class JwtAuthGuard extends AuthGuard('jwt') {
    
}
