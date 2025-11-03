# Generations API

A Node.js API with TypeScript for image generation with JWT-based authentication.

## Features

- JWT-based authentication with signup and login
- Password hashing with bcrypt
- Token-protected routes
- Generations API with simulated delay and overload handling
- Input validation with Zod
- MongoDB database with Mongoose
- OpenAPI specification
- Docker support

## Setup

### Prerequisites

- Node.js 20+
- MongoDB (or use Docker)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (see `.env.example`):
```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
DATABASE_URL=mongodb://user:password@localhost:27017/generations_db?authSource=admin
NODE_ENV=development
```

3. Start MongoDB database (or use Docker - see `HOW_TO_RUN_MONGODB.md`)

4. Run the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication

- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Login user

### Generations

- `POST /generations` - Create a new generation (requires authentication)
- `GET /generations?limit=5` - Get generations for authenticated user

### Health

- `GET /health` - Health check

## Docker

Run with Docker Compose:

```bash
docker-compose up
```

This will start:
- MongoDB database on port 27017
- API server on port 3000

## Development

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Type check without building

## OpenAPI Specification

See `openapi.yaml` for the complete API specification.



