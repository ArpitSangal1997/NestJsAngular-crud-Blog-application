# Deployment Guide

## Overview

This guide covers deploying NestAngularCrud to production environments.

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Code reviewed and committed
- [ ] Environment variables configured
- [ ] Database backed up
- [ ] SSL certificates ready
- [ ] Domain configured
- [ ] Rate limits tuned
- [ ] Logging verified

## Docker Deployment

### Prerequisites

- Docker installed on server
- Docker Compose installed
- Domain name configured
- SSL certificate (Let's Encrypt recommended)

### Step 1: Prepare Environment

```bash
# Create production .env
cat > .env << EOF
NODE_ENV=production
APP_PORT=3000
MONGODB_URI=mongodb://root:securepassword@mongodb:27017/nestangularcrud?authSource=admin
JWT_SECRET=$(openssl rand -base64 32)
CORS_ORIGIN=https://yourdomain.com
LOG_LEVEL=info
EOF
```

### Step 2: Update docker-compose.yml

Modify environment variables and ensure:
- Strong MongoDB password
- Correct CORS_ORIGIN
- Proper restart policies
- Volume persistence

### Step 3: Deploy

```bash
# Pull latest code
git pull origin main

# Build images
docker-compose build

# Start services
docker-compose up -d

# Verify services
docker-compose ps

# Check logs
docker-compose logs -f
```

## Manual Deployment (Linux/VPS)

### Prerequisites

- Node.js 18+ installed
- MongoDB 5+ installed
- Nginx installed
- PM2 or similar process manager

### Step 1: Setup Backend

```bash
# Navigate to backend directory
cd /var/www/nestangularcrud/backend

# Install dependencies
npm ci --production

# Build application
npm run build

# Start with PM2
pm2 start dist/main.js --name "nestangularcrud-api" --instances 2

# Save PM2 configuration
pm2 save
```

### Step 2: Setup Frontend

```bash
# Build frontend
cd /var/www/nestangularcrud/frontend
npm run build:prod

# Copy built files to web root
cp -r dist/nestangularcrud-frontend/* /var/www/html/

# Set permissions
chown -R www-data:www-data /var/www/html/
chmod -R 755 /var/www/html/
```

### Step 3: Configure Nginx

Create `/etc/nginx/sites-available/nestangularcrud`:

```nginx
# Frontend
server {
    listen 80;
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Redirect HTTP to HTTPS
    if ($scheme != "https") {
        return 301 https://$server_name$request_uri;
    }

    root /var/www/html;
    index index.html;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api/ {
        proxy_pass http://localhost:3000/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json application/javascript;
}
```

Enable the site:

```bash
ln -s /etc/nginx/sites-available/nestangularcrud /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

### Step 4: SSL Certificate

Using Let's Encrypt:

```bash
# Install Certbot
apt-get install certbot python3-certbot-nginx

# Create certificate
certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
certbot renew --dry-run
```

## Database Backup & Recovery

### MongoDB Backup

```bash
# Backup
mongodump --uri="mongodb://root:password@localhost:27017/nestangularcrud" \
          --archive=nestangularcrud-$(date +%Y%m%d).archive

# Restore
mongorestore --uri="mongodb://root:password@localhost:27017/nestangularcrud" \
             --archive=nestangularcrud-20240101.archive
```

### Automated Backups

Create `/usr/local/bin/backup-nestangularcrud.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/nestangularcrud"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

mongodump --uri="mongodb://root:password@localhost:27017/nestangularcrud" \
          --archive=$BACKUP_DIR/nestangularcrud-$DATE.archive

# Keep only last 7 days
find $BACKUP_DIR -name "nestangularcrud-*.archive" -mtime +7 -delete
```

Add to crontab:

```bash
0 2 * * * /usr/local/bin/backup-nestangularcrud.sh
```

## Monitoring & Logging

### PM2 Monitoring

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs nestangularcrud-api

# Save logs
pm2 logs nestangularcrud-api > /var/log/nestangularcrud.log
```

### Log Rotation

Create `/etc/logrotate.d/nestangularcrud`:

```
/var/log/nestangularcrud.log {
    daily
    rotate 7
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
```

## Performance Optimization

### Backend Optimization

1. **Rate Limiting**: Already configured
2. **Compression**: Enable in Nginx (gzip)
3. **Caching**: Redis for session storage
4. **Database Indexing**: Create indexes for frequent queries

### Frontend Optimization

1. **Code Splitting**: Lazy-loaded modules enabled
2. **Production Build**: Use `npm run build:prod`
3. **CDN**: Serve static files from CDN
4. **Service Workers**: Implement for offline support

## Scaling

### Horizontal Scaling

```bash
# Use PM2 cluster mode
pm2 start dist/main.js -i max --name "nestangularcrud-api"
```

### Load Balancing

Use Nginx upstream:

```nginx
upstream nestangularcrud {
    server localhost:3000;
    server localhost:3001;
    server localhost:3002;
}

location /api/ {
    proxy_pass http://nestangularcrud;
}
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd backend && npm ci
          cd ../frontend && npm ci
      
      - name: Run tests
        run: |
          cd backend && npm run test
          cd ../frontend && npm run test
      
      - name: Build
        run: |
          cd backend && npm run build
          cd ../frontend && npm run build:prod
      
      - name: Deploy to server
        run: |
          # Deploy commands here
```

## Troubleshooting

### High CPU Usage

```bash
# Check processes
top

# Restart service
pm2 restart nestangularcrud-api
```

### Database Connection Issues

```bash
# Check MongoDB status
systemctl status mongod

# Restart MongoDB
systemctl restart mongod

# Check connections
mongo admin --eval "db.adminCommand('connPoolStats')"
```

### Out of Memory

```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm start

# Or in PM2
pm2 start dist/main.js --max-memory-restart 1G
```

## Security in Production

1. **SSL/TLS**: Always use HTTPS
2. **Firewalls**: Configure firewall rules
3. **Secrets**: Use environment variables, never commit secrets
4. **Updates**: Keep dependencies updated
5. **Monitoring**: Monitor for suspicious activity
6. **Backups**: Regular backups of database

## Rollback Strategy

```bash
# Keep previous versions tagged
git tag v1.0.0

# In case of issues, checkout previous version
git checkout v1.0.0

# Rebuild and restart
npm run build
pm2 restart nestangularcrud-api
```

## Support & Monitoring

- Monitor application health
- Set up alerts for errors
- Maintain regular backups
- Keep logs for debugging
- Monitor database performance

---

For additional help, check application logs and API documentation.
