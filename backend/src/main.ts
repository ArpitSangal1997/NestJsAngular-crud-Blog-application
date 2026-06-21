import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { LoggerConfig } from './logger/logger';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new LoggerConfig(),
  });

  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port');
  const corsOrigin = configService.get<string>('cors.origin');

  // Security (relaxed CSP for Swagger UI)
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
          imgSrc: ["'self'", 'data:', 'https:'],
        },
      },
    }),
  );
  app.enableCors({
    origin: corsOrigin,
    credentials: true,
  });

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Filters & Interceptors
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new LoggingInterceptor());

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('NestAngularCrud API')
    .setDescription('Production-ready CRUD API with NestJS and MongoDB')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Users', 'User management endpoints')
    .addTag('Authentication', 'Authentication endpoints')
    .addTag('Blog', 'Blog posts, comments, and likes')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  async function startServer(portNumber: number, remainingRetries = 10): Promise<void> {
    try {
      await app.listen(portNumber);
      console.log(`🚀 Server is running on http://localhost:${portNumber}`);
      console.log(`📚 API Documentation: http://localhost:${portNumber}/api/docs`);
    } catch (error: any) {
      if (error?.code === 'EADDRINUSE' && remainingRetries > 0) {
        const nextPort = portNumber + 1;
        console.warn(`Port ${portNumber} is already in use. Trying port ${nextPort}...`);
        return startServer(nextPort, remainingRetries - 1);
      }
      throw error;
    }
  }

  await startServer(port);
}

bootstrap();
