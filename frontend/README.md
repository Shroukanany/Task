# Authentication Frontend

React + TypeScript frontend for authentication.

## Setup

```bash
npm install
npm start
```

Runs on `http://localhost:3001`

## Environment Variables

Create `.env.local`:
```
REACT_APP_API_URL=http://localhost:3000/auth
```

## Pages

- `/signup` - User registration
- `/signin` - User login
- `/app` - Protected application page

## Validation Rules

**Email:** Valid email format  
**Name:** Minimum 3 characters  
**Password:** 
- Minimum 8 characters
- At least one letter
- At least one number
- At least one special character

## Scripts

- `npm start` - Development mode
- `npm run build` - Production build
- `npm test` - Run tests
