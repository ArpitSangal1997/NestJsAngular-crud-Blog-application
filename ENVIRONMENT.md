# Environment Configuration

## Development

### Backend
```
NODE_ENV=development
APP_PORT=3000
MONGODB_URI=mongodb://localhost:27017/nestangularcrud
JWT_SECRET=dev-secret-key-change-in-production
CORS_ORIGIN=http://localhost:4200
LOG_LEVEL=debug
```

### Frontend
```
API_URL=http://localhost:3000/api/v1
```

## Production

### Backend
```
NODE_ENV=production
APP_PORT=3000
MONGODB_URI=mongodb://[username:password@]mongodb:27017/nestangularcrud?authSource=admin
JWT_SECRET=[strong-random-secret-key]
CORS_ORIGIN=https://yourdomain.com
LOG_LEVEL=info
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend
```
API_URL=https://api.yourdomain.com/api/v1
```

## Security Notes

1. Never commit `.env` files to version control
2. Use strong, random JWT_SECRET in production
3. Update CORS_ORIGIN for your domain
4. Ensure MongoDB credentials are secure
5. Use HTTPS in production
6. Rotate secrets regularly

## MongoDB Connection String

### Local Development
```
mongodb://localhost:27017/nestangularcrud
```

### Docker Compose
```
mongodb://root:root123@mongodb:27017/nestangularcrud?authSource=admin
```

### Atlas (Cloud)
```
mongodb+srv://username:password@cluster.mongodb.net/nestangularcrud
```
