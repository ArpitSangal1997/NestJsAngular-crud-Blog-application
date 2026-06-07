import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

interface AuthPayload {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<{ access_token: string; user: any }> {
    try {
      const user = await this.usersService.findByEmail(loginDto.email);

      const isPasswordValid = await this.usersService.validatePassword(
        loginDto.email,
        loginDto.password,
      );

      if (!isPasswordValid) {
        throw new Error('Invalid credentials');
      }

      const payload: AuthPayload = {
        id: user._id.toString(),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      };

      const access_token = this.jwtService.sign(payload);

      this.logger.log(`User logged in: ${loginDto.email}`);

      return {
        access_token,
        user: payload,
      };
    } catch (error) {
      this.logger.error(`Login error: ${(error as Error).message}`);
      throw error;
    }
  }

  async validateToken(token: string): Promise<AuthPayload | null> {
    try {
      const payload = this.jwtService.verify(token);
      return payload;
    } catch (error) {
      this.logger.error(`Token validation error: ${(error as Error).message}`);
      return null;
    }
  }
}
