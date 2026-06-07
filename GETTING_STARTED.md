# Getting Started

This guide will help you get the NestAngularCrud application up and running.

## Prerequisites

- **Node.js** 18 or higher ([download](https://nodejs.org/))
- **MongoDB** 5 or higher ([download](https://www.mongodb.com/try/download/community))
- **Git** ([download](https://git-scm.com/))
- **Docker & Docker Compose** (optional, for containerized deployment)

## Installation & Setup

### 1. Clone or Extract the Repository

```bash
cd NestAngularCrud
```

### 2. Backend Setup

#### Step 1: Install Dependencies

```bash
cd backend
npm install
```

#### Step 2: Environment Configuration

```bash
# Copy example environment file
cp .env.example .env

# Edit .env with your settings
# Default values should work for local development
```

#### Step 3: Ensure MongoDB is Running

**Windows:**
```bash
# If MongoDB is installed as a service
net start MongoDB

# Or start MongoDB manually
mongod
```

**macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

#### Step 4: Run Backend

```bash
# Development mode
npm run start:dev

# Server will start at http://localhost:3000
# API Docs available at http://localhost:3000/api/docs
```

### 3. Frontend Setup (in another terminal)

#### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

#### Step 2: Run Frontend

```bash
# Development mode
npm start

# Application will open at http://localhost:4200
```

## Verification

### Backend Health Check

```bash
curl http://localhost:3000/api/v1/health
```

Expected response:
```json
{
  "status": "UP",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "version": "1.0.0"
}
```

### Frontend Access

Open your browser and navigate to:
```
http://localhost:4200
```

You should see the login page.

## Creating Test Users

### Via API (Using Postman or cURL)

```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "password": "password123"
  }'
```

### Via Frontend

Once the frontend is running, you can only login. Create users via the API or database directly for testing.

## Logging In

1. Navigate to http://localhost:4200
2. Use credentials:
   - Email: `user@example.com` (or the one you created)
   - Password: `password123` (or the one you set)
3. Click Login

## Docker Setup (Alternative)

If you prefer to run everything in Docker:

```bash
# From project root
docker-compose up -d

# Wait for services to start (about 30 seconds)

# Access applications:
# Frontend: http://localhost
# Backend: http://localhost:3000
# API Docs: http://localhost:3000/api/docs
```

## Useful Commands

### Backend

```bash
# Development with auto-reload
npm run start:dev

# Build for production
npm run build

# Run tests
npm run test

# Linting
npm run lint

# Format code
npm run format
```

### Frontend

```bash
# Development server
npm start

# Production build
npm run build:prod

# Run tests
npm run test

# Linting
npm run lint
```

## Troubleshooting

### MongoDB Connection Error

**Error:** `connect ECONNREFUSED 127.0.0.1:27017`

**Solution:**
1. Ensure MongoDB is running
2. Check connection string in `.env`
3. Verify MongoDB is listening on port 27017

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::3000`

**Solution (Windows):**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

**Solution (macOS/Linux):**
```bash
# Find and kill process
lsof -i :3000
kill -9 <PID>
```

### CORS Error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
1. Check `CORS_ORIGIN` in backend `.env`
2. Ensure it matches your frontend URL
3. Restart backend after changing `.env`

### Authentication Issues

**Error:** `401 Unauthorized`

**Solution:**
1. Ensure you're logged in
2. Token might have expired - login again
3. Check browser console for errors

## Database Management

### View Database with MongoDB Compass

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Browser `nestangularcrud` database

### Command Line Access

```bash
# Connect to MongoDB
mongosh

# Select database
use nestangularcrud

# View collections
show collections

# View users
db.users.find()

# View specific user
db.users.findOne({ email: "user@example.com" })
```

## Next Steps

1. Review [Backend README](./backend/README.md)
2. Review [Frontend README](./frontend/README.md)
3. Check [API Documentation](http://localhost:3000/api/docs)
4. Explore the code structure
5. Customize for your needs

## Support

- Check backend logs: `backend/logs/`
- Check browser console: F12 in browser
- Review API docs: http://localhost:3000/api/docs
- Check application README.md files

## Performance Tips

1. Enable production mode for frontend: `npm run build:prod`
2. Use MongoDB indexing for large datasets
3. Implement pagination for user lists
4. Use rate limiting (already configured)
5. Enable CORS caching headers

Happy coding! 🚀
