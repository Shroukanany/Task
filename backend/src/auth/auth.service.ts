import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(email: string, password: string, name: string) {
    const user = await this.usersService.create(email, name, password);
    const token = this.jwtService.sign({ email: user.email, sub: user._id });
    return { access_token: token, user: { id: user._id, email: user.email, name: user.name } };
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user || !(await this.usersService.validatePassword(password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const token = this.jwtService.sign({ email: user.email, sub: user._id });
    return { access_token: token, user: { id: user._id, email: user.email, name: user.name } };
  }
}
