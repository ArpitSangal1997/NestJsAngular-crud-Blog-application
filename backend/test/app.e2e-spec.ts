import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect({
        status: 'UP',
        version: '1.0.0',
      });
  });

  describe('Users API (e2e)', () => {
    let userId: string;

    it('POST /api/v1/users - Create user', () => {
      return request(app.getHttpServer())
        .post('/api/v1/users')
        .send({
          email: 'test@example.com',
          firstName: 'Test',
          lastName: 'User',
          password: 'password123',
        })
        .expect(201);
    });

    it('GET /api/v1/users - Get all users', () => {
      return request(app.getHttpServer())
        .get('/api/v1/users')
        .expect(200);
    });
  });

  describe('Auth API (e2e)', () => {
    it('POST /api/v1/auth/login - Login user', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123',
        })
        .expect(200)
        .expect((res) => {
          if (!res.body.access_token) {
            throw new Error('Missing access_token');
          }
        });
    });
  });
});
