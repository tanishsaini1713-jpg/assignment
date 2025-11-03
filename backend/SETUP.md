# Setup Guide

## Quick Start with Docker (Recommended)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Start all services:
   ```bash
   docker-compose up
   ```

   This will start:
   - PostgreSQL database on port 5432
   - API server on port 3000

3. The API will be available at `http://localhost:3000`

## Local Development Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Set Up Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
DATABASE_URL=postgresql://user:password@localhost:5432/generations_db
NODE_ENV=development
```

**Important**: Replace the values with your actual database credentials.

### Step 3: Start PostgreSQL Database

Make sure PostgreSQL is running. You can:

- Use Docker to run PostgreSQL:
  ```bash
  docker run --name postgres -e POSTGRES_USER=user -e POSTGRES_PASSWORD=password -e POSTGRES_DB=generations_db -p 5432:5432 -d postgres:15-alpine
  ```

- Or use your local PostgreSQL installation

### Step 4: Run the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## Testing the API

### 1. Create a User (Signup)

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

Save the token from the response.

### 3. Create a Generation

```bash
curl -X POST http://localhost:3000/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "prompt": "A beautiful sunset over mountains",
    "style": "realistic"
  }'
```

### 4. Get Generations

```bash
curl -X GET "http://localhost:3000/generations?limit=5" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Health Check

```bash
curl http://localhost:3000/health
```

## Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Type check without building

## Troubleshooting

### Database Connection Errors

- Make sure PostgreSQL is running
- Check your `DATABASE_URL` in the `.env` file
- Verify database credentials
- Check if the database port (5432) is not blocked

### Port Already in Use

If port 3000 is already in use:
- Change `PORT` in your `.env` file
- Or stop the service using port 3000

### TypeScript Errors

If you see TypeScript errors:
- Make sure all dependencies are installed: `npm install`
- Run `npm run type-check` to see detailed errors

## Project Structure

```
backend/
├── src/
│   ├── config/        # Database configuration
│   ├── controllers/   # Request handlers
│   ├── middleware/    # Auth & error handling
│   ├── models/        # TypeScript interfaces
│   ├── routes/        # API routes
│   ├── services/      # Business logic
│   ├── validators/    # Zod schemas
│   └── index.ts       # Entry point
├── dist/              # Compiled JavaScript (after build)
├── package.json       # Dependencies
├── tsconfig.json      # TypeScript configuration
├── docker-compose.yml # Docker setup
├── Dockerfile         # Docker image definition
└── openapi.yaml       # API documentation
```



