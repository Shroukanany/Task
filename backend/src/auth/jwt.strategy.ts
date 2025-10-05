import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from '../users/users.service';

/**
 * JWT Strategy for Passport
 * Validates JWT tokens and extracts user info from payload
 * Token must be in Authorization header as "Bearer <token>"
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
    });
  }

  /**
   * Validates JWT payload and retrieves user
   * Called automatically by Passport when JWT is verified
   * @param payload - Decoded JWT payload {email, sub: userId}
   * @returns User object attached to request context
   * @throws UnauthorizedException if user not found
   */
  async validate(payload: any) {
    const user = await this.usersService.findById(payload.sub);
    if (!user) {
      throw new UnauthorizedException();
    }
    return { userId: payload.sub, email: payload.email };
  }
}
