import { registerAs } from '@nestjs/config';

export const mongoConfig = registerAs('mongo', () => ({
  uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/nestangularcrud',
}));

export const jwtConfig = registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'your-secret-key',
  expirationTime: process.env.JWT_EXPIRATION || '7d',
}));

export const appConfig = registerAs('app', () => ({
  port: parseInt(process.env.APP_PORT || '3000'),
  env: process.env.NODE_ENV || 'development',
  name: process.env.APP_NAME || 'NestAngularCrud',
}));

export const corsConfig = registerAs('cors', () => ({
  origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
  credentials: true,
}));

export const rateLimitConfig = registerAs('rateLimit', () => ({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
}));
