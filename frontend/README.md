# NestAngularCrud Frontend

Production-ready Angular CRUD frontend with comprehensive authentication, user management, and security features.

## Features

- ✅ Authentication with JWT
- ✅ User CRUD operations
- ✅ Responsive UI
- ✅ HTTP Interceptors (Auth, Error handling)
- ✅ Route Guards
- ✅ Lazy-loaded modules
- ✅ Reactive Forms with validation
- ✅ Angular NgModules (standalone: false)
- ✅ Environment configuration

## Installation

```bash
npm install
```

## Running the App

```bash
# Development
npm start

# Production build
npm run build:prod
```

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── models/
│   │   │   └── services/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   └── users/
│   │   ├── shared/
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   ├── environments/
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── package.json
└── tsconfig.json
```

## Default Credentials

Use any of these test accounts (create via API):
- Email: user@example.com
- Password: password123

## API Integration

Update `src/environments/environment.ts` with your backend API URL:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api/v1'
};
```

## Features

### Authentication
- Login with email and password
- JWT token storage
- Automatic logout on token expiration
- Protected routes with AuthGuard

### User Management
- Create new users
- View all users with pagination
- Edit existing users
- Delete users
- Input validation
- Error handling

## Styling

The application uses vanilla CSS with:
- CSS Grid and Flexbox for layout
- Responsive design
- Clean, modern color scheme
- Smooth transitions and animations

## License

MIT
