# NestAngularCrud - Production Ready Full-Stack CRUD Application

A comprehensive, production-ready full-stack CRUD application built with **NestJS** (backend), **Angular** (frontend), and **MongoDB** (database).

## 🎯 Overview

NestAngularCrud is a complete, enterprise-grade CRUD application featuring:

- **NestJS Backend**: REST API with MongoDB integration, comprehensive security, logging, and API documentation
- **Angular Frontend**: Modern, responsive UI with authentication, user management, and state handling (using NgModules, standalone: false)
- **MongoDB Database**: Document-oriented database for data persistence
- **Docker**: Complete containerization for easy deployment

## ✨ Features

### Backend (NestJS)
- ✅ RESTful API with CRUD operations
- ✅ MongoDB integration with Mongoose
- ✅ JWT Authentication & Authorization
- ✅ Security: Helmet, CORS, Rate Limiting, Input Validation
- ✅ Comprehensive Logging (Winston with daily rotation)
- ✅ API Documentation (Swagger/OpenAPI)
- ✅ Exception Handling & Logging Interceptors
- ✅ Environment Configuration
- ✅ Production-ready structure
- ✅ Error tracking and logging

### Frontend (Angular)
- ✅ Authentication with JWT tokens
- ✅ User CRUD Management
- ✅ Responsive UI Design
- ✅ Lazy-loaded Feature Modules
- ✅ HTTP Interceptors (Auth, Error handling)
- ✅ Route Guards for protected routes
- ✅ Reactive Forms with validation
- ✅ NgModules architecture (standalone: false)
- ✅ Pagination support

### General
- ✅ Docker & Docker Compose configuration
- ✅ Development and Production environments
- ✅ Comprehensive documentation
- ✅ Best practices for scalability

## 📁 Project Structure

```
NestAngularCrud/
├── backend/
│   ├── src/
│   │   ├── common/
│   │   │   ├── decorators/
│   │   │   ├── filters/
│   │   │   ├── guards/
│   │   │   └── interceptors/
│   │   ├── config/
│   │   ├── logger/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   └── users/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── guards/
│   │   │   │   ├── interceptors/
│   │   │   │   ├── models/
│   │   │   │   └── services/
│   │   │   ├── modules/
│   │   │   │   ├── auth/
│   │   │   │   └── users/
│   │   │   ├── app-routing.module.ts
│   │   │   ├── app.component.ts
│   │   │   └── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── Dockerfile
│   ├── nginx.conf
│   └── README.md
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 5+
- Docker & Docker Compose (optional)

### Option 1: Local Development

#### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
# MONGODB_URI=mongodb://localhost:27017/nestangularcrud
# JWT_SECRET=your-secret-key

# Start MongoDB (ensure it's running)
# On Windows with MongoDB installed locally:
# net start MongoDB

# Run development server
npm run start:dev

# Server runs at http://localhost:3000
# API Documentation: http://localhost:3000/api/docs
```

#### Frontend Setup

```bash
# In another terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Application runs at http://localhost:4200
```

### Option 2: Docker Compose

```bash
# From project root directory
docker-compose up -d

# Services will be available at:
# Frontend: http://localhost
# Backend API: http://localhost:3000
# API Docs: http://localhost:3000/api/docs
# MongoDB: localhost:27017
```

## 📚 API Documentation

Once the backend is running, visit:
```
http://localhost:3000/api/docs
```

### Key Endpoints

#### Users
- `GET /api/v1/users` - Get all users (paginated)
- `GET /api/v1/users/:id` - Get user by ID
- `POST /api/v1/users` - Create new user
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

#### Authentication
- `POST /api/v1/auth/login` - User login

#### Health Check
- `GET /api/v1/health` - Health check endpoint

## 🔐 Security Features

### Authentication
- JWT-based authentication
- Secure password hashing with bcryptjs
- Token validation on protected routes

### API Security
- CORS configuration
- Helmet for secure HTTP headers
- Rate limiting
- Input validation with class-validator
- Exception handling filters

### Best Practices
- Environment variable management
- Secure password storage
- Token expiration handling
- Comprehensive error handling
- Request/Response logging

## 🛠️ Development Commands

### Backend

```bash
cd backend

# Development
npm run start:dev

# Production build
npm run build

# Run production build
npm run start:prod

# Testing
npm run test
npm run test:cov
npm run test:e2e

# Linting
npm run lint

# Formatting
npm run format
```

### Frontend

```bash
cd frontend

# Development
npm start

# Production build
npm run build:prod

# Testing
npm run test

# Linting
npm run lint
```

## 🔧 Configuration

### Backend Environment Variables

Create `.env` file in backend directory:

```env
NODE_ENV=development
APP_PORT=3000
APP_NAME=NestAngularCrud

# MongoDB
MONGODB_URI=mongodb://localhost:27017/nestangularcrud

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d

# CORS
CORS_ORIGIN=http://localhost:4200

# Logging
LOG_LEVEL=debug

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend Environment Configuration

Update `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api/v1'
};
```

## 📦 Deployment

### Docker Production Build

```bash
# Build all images
docker-compose build

# Run in production mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Environment for Production

Update `docker-compose.yml` with production values:
- Strong JWT_SECRET
- Production MongoDB credentials
- Correct CORS_ORIGIN
- Updated API URLs

## 🧪 Testing

### Backend

```bash
# Unit tests
cd backend
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

### Frontend

```bash
# Unit tests
cd frontend
npm run test

# Build for production
npm run build:prod
```

## 📋 Default Login

Use these credentials after creating a user via the API:

```
Email: user@example.com
Password: password123
```

## 🔄 Workflow

1. **Create User** - Register new user via API or signup form
2. **Login** - Authenticate with credentials to receive JWT token
3. **Manage Users** - View, edit, and delete users
4. **Token Expiration** - Automatic logout when token expires

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running on port 27017
- Check connection string in `.env`
- Verify authentication credentials

### CORS Errors
- Check `CORS_ORIGIN` in backend `.env`
- Ensure it matches frontend URL
- Backend and frontend must be on correct ports

### Port Already in Use
```bash
# Kill process using port (example: port 3000)
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :3000
kill -9 <PID>
```

## 📖 Documentation

For detailed documentation:
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

## 🤝 Contributing

Follow these guidelines:
1. Use consistent code style
2. Write meaningful commit messages
3. Test before submitting
4. Update documentation as needed

## 📄 License

MIT License - see LICENSE file for details

## 👥 Support

For issues or questions:
1. Check the troubleshooting section
2. Review documentation
3. Check backend and frontend logs
4. API documentation at `/api/docs`

---

**Built with ❤️ for production-grade applications**

**Version**: 1.0.0  
**Last Updated**: 2024
