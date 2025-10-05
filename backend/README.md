# Authentication Backend

NestJS-based authentication API with MongoDB.

## Setup

```bash
npm install
cp .env.example .env
npm run start:dev
```

## Environment Variables

```
MONGODB_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=your-secret-key
JWT_EXPIRATION=1d
PORT=3000
```

## API Endpoints

### POST /auth/register
Register a new user.

**Body:**
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "Password123!"
}
```

### POST /auth/login
Login user.

**Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

### GET /auth/profile
Get user profile (protected endpoint).

**Headers:**
```
Authorization: Bearer <token>
```

## Documentation

Swagger API documentation available at `http://localhost:3000/api`

## Scripts

- `npm run start:dev` - Development mode
- `npm run build` - Build for production
- `npm run start:prod` - Production mode
- `npm test` - Run tests
