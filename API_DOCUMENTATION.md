# API Documentation

Complete API documentation for NestAngularCrud backend.

## Base URL

```
Development: http://localhost:3000/api/v1
Production: https://yourdomain.com/api/v1
```

## Authentication

Most endpoints require JWT Bearer token authentication.

**Header Format:**
```
Authorization: Bearer <access_token>
```

## Response Format

### Success Response

```json
{
  "data": {},
  "statusCode": 200
}
```

### Error Response

```json
{
  "statusCode": 400,
  "timestamp": "2024-01-01T12:00:00.000Z",
  "path": "/api/v1/users",
  "method": "POST",
  "message": "Error message",
  "error": "Error type"
}
```

## Endpoints

### Health Check

#### Get Health Status
- **URL**: `/health`
- **Method**: `GET`
- **Auth**: No
- **Response**: 
```json
{
  "status": "UP",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "version": "1.0.0"
}
```

---

### Authentication

#### User Login
- **URL**: `/auth/login`
- **Method**: `POST`
- **Auth**: No
- **Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response** (201):
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```
- **Status Codes**:
  - `200`: Login successful
  - `401`: Invalid credentials
  - `400`: Missing required fields

---

### Users

#### Get All Users
- **URL**: `/users`
- **Method**: `GET`
- **Auth**: Yes (Bearer Token)
- **Query Parameters**:
  - `skip` (optional): Number of users to skip (default: 0)
  - `limit` (optional): Number of users to return (default: 10)
- **Response** (200):
```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phone": "+1234567890",
      "address": "123 Main St",
      "isActive": true,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 50,
    "skip": 0,
    "limit": 10
  }
}
```
- **Status Codes**:
  - `200`: Success
  - `401`: Unauthorized

**Example:**
```bash
curl -H "Authorization: Bearer token" \
  "http://localhost:3000/api/v1/users?skip=0&limit=10"
```

#### Get User by ID
- **URL**: `/users/:id`
- **Method**: `GET`
- **Auth**: Yes (Bearer Token)
- **Parameters**:
  - `id` (path): User ID (MongoDB ObjectId)
- **Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "address": "123 Main St",
  "isActive": true,
  "createdAt": "2024-01-01T12:00:00.000Z",
  "updatedAt": "2024-01-01T12:00:00.000Z"
}
```
- **Status Codes**:
  - `200`: Success
  - `401`: Unauthorized
  - `404`: User not found

**Example:**
```bash
curl -H "Authorization: Bearer token" \
  "http://localhost:3000/api/v1/users/507f1f77bcf86cd799439011"
```

#### Create User
- **URL**: `/users`
- **Method**: `POST`
- **Auth**: No
- **Body**:
```json
{
  "email": "newuser@example.com",
  "firstName": "Jane",
  "lastName": "Smith",
  "password": "securepassword123",
  "phone": "+1234567890",
  "address": "123 Main St"
}
```
- **Response** (201):
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "email": "newuser@example.com",
  "firstName": "Jane",
  "lastName": "Smith",
  "phone": "+1234567890",
  "address": "123 Main St",
  "isActive": true,
  "createdAt": "2024-01-01T13:00:00.000Z",
  "updatedAt": "2024-01-01T13:00:00.000Z"
}
```
- **Validation**:
  - `email`: Required, must be valid email, must be unique
  - `firstName`: Required, string
  - `lastName`: Required, string
  - `password`: Required, minimum 6 characters
  - `phone`: Optional, string
  - `address`: Optional, string
- **Status Codes**:
  - `201`: User created successfully
  - `400`: Validation failed or user already exists
  - `409`: Email already in use

**Example:**
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "firstName": "Jane",
    "lastName": "Smith",
    "password": "securepassword123"
  }'
```

#### Update User
- **URL**: `/users/:id`
- **Method**: `PATCH`
- **Auth**: Yes (Bearer Token)
- **Parameters**:
  - `id` (path): User ID (MongoDB ObjectId)
- **Body** (all fields optional):
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "password": "newpassword123",
  "phone": "+1234567890",
  "address": "456 Oak Ave"
}
```
- **Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "firstName": "Jane",
  "lastName": "Smith",
  "phone": "+1234567890",
  "address": "456 Oak Ave",
  "isActive": true,
  "updatedAt": "2024-01-01T14:00:00.000Z"
}
```
- **Status Codes**:
  - `200`: User updated successfully
  - `400`: Validation failed
  - `401`: Unauthorized
  - `404`: User not found

**Example:**
```bash
curl -X PATCH http://localhost:3000/api/v1/users/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer token" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "phone": "+9876543210"
  }'
```

#### Delete User
- **URL**: `/users/:id`
- **Method**: `DELETE`
- **Auth**: Yes (Bearer Token)
- **Parameters**:
  - `id` (path): User ID (MongoDB ObjectId)
- **Response** (200):
```json
{
  "message": "User successfully deleted"
}
```
- **Status Codes**:
  - `200`: User deleted successfully
  - `401`: Unauthorized
  - `404`: User not found

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/v1/users/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer token"
```

---

## Error Codes

| Code | Message | Meaning |
|------|---------|---------|
| 400 | Bad Request | Invalid request format or validation error |
| 401 | Unauthorized | Missing or invalid authentication token |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists (e.g., duplicate email) |
| 422 | Unprocessable Entity | Validation error |
| 500 | Internal Server Error | Server error |

---

## Rate Limiting

By default, API is rate-limited:
- **Window**: 15 minutes
- **Max Requests**: 100 per window

Response headers include:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```

---

## Pagination

When retrieving multiple resources, use pagination:

```bash
# Get first 10 users
curl "http://localhost:3000/api/v1/users?skip=0&limit=10"

# Get next 10 users
curl "http://localhost:3000/api/v1/users?skip=10&limit=10"
```

---

## Common Use Cases

### Create User and Login

1. Create user:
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

2. Login:
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

3. Use returned token in subsequent requests:
```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/v1/users
```

### Pagination Example

```bash
# Get page 1 (10 users per page)
curl -H "Authorization: Bearer token" \
  "http://localhost:3000/api/v1/users?skip=0&limit=10"

# Get page 2
curl -H "Authorization: Bearer token" \
  "http://localhost:3000/api/v1/users?skip=10&limit=10"

# Get page 3
curl -H "Authorization: Bearer token" \
  "http://localhost:3000/api/v1/users?skip=20&limit=10"
```

---

## API Testing with Postman

1. Import API documentation: Visit `/api/docs` and export OpenAPI spec
2. Create environment variable: `base_url = http://localhost:3000/api/v1`
3. Create variable: `token` (set after login)
4. Use in requests: `{{base_url}}/users` and header `Authorization: Bearer {{token}}`

---

## CORS Configuration

By default, CORS is configured for:
```
http://localhost:4200
```

To add more origins, update `CORS_ORIGIN` in `.env`

---

For live API documentation, visit: `http://localhost:3000/api/docs`
