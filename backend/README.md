# NestAngularCrud Backend API

Production-ready NestJS CRUD API with MongoDB, comprehensive security, logging, and documentation.

## Features

- ✅ RESTful CRUD API
- ✅ MongoDB Integration with Mongoose
- ✅ JWT Authentication
- ✅ Comprehensive Logging (Winston)
- ✅ Security (Helmet, CORS, Rate Limiting)
- ✅ API Documentation (Swagger/OpenAPI)
- ✅ Input Validation (Class Validator)
- ✅ Exception Handling
- ✅ Request Logging Interceptor
- ✅ Environment Configuration
- ✅ Production-ready Structure

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file:

```env
NODE_ENV=development
APP_PORT=3000
MONGODB_URI=mongodb://localhost:27017/nestangularcrud
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:4200
LOG_LEVEL=debug
```

## Running the App

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## API Documentation

Once running, visit: `http://localhost:3000/api/docs`

## Project Structure

```
backend/
├── src/
│   ├── common/
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   └── interceptors/
│   ├── config/
│   ├── database/
│   ├── logger/
│   ├── modules/
│   │   ├── auth/
│   │   └── users/
│   ├── app.controller.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
├── package.json
└── tsconfig.json
```

## API Endpoints

### Users
- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/:id` - Get user by ID
- `POST /api/v1/users` - Create new user
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

### Authentication
- `POST /api/v1/auth/login` - User login

### Health
- `GET /api/v1/health` - Health check

### Blog
- `GET /api/v1/posts` - List posts (query params: `skip`, `limit`)
- `GET /api/v1/posts/:id` - Get post by id
- `POST /api/v1/posts` - Create post (authenticated)
- `POST /api/v1/posts/:id/comments` - Add comment to post (authenticated)
- `POST /api/v1/posts/:id/like` - Like a post (authenticated)
- `POST /api/v1/posts/:id/unlike` - Unlike a post (authenticated)
 - `PATCH /api/v1/posts/:id` - Update a post (authenticated, author only)
 - `DELETE /api/v1/posts/:id` - Delete a post (authenticated, author only)

## Security Features

- Helmet: Secure HTTP headers
- CORS: Cross-Origin Resource Sharing
- Input Validation: Class Validator
- Password Hashing: bcryptjs
- JWT Authentication
- Request/Response Logging

## License

MIT
