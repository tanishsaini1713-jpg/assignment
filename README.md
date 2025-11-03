# Image Generation Studio - Full Stack Application

A complete full-stack application for image generation with authentication, built with Node.js, React, TypeScript, and MongoDB.

## 📁 Project Structure

```
kunal_assignment/
├── backend/          # Node.js + Express + TypeScript + MongoDB API
├── frontend/         # React + TypeScript + Tailwind CSS
└── README.md         # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- MongoDB (or Docker Desktop)
- npm

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up MongoDB (choose one):
   - **Option A - Docker (Recommended):**
     ```bash
     docker-compose -f docker-compose.mongodb.yml up -d
     ```
   - **Option B - Local MongoDB:**
     Make sure MongoDB is running on `localhost:27017`

4. Create `.env` file:
   ```env
   PORT=3000
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   DATABASE_URL=mongodb://localhost:27017/generations_db
   NODE_ENV=development
   ```

5. Start backend:
   ```bash
   npm run dev
   ```

   Backend will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create `.env` file if you need to change API URL:
   ```env
   VITE_API_URL=http://localhost:3000
   ```

4. Start frontend:
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:3001`

## 📚 Documentation

### Backend

- **API Documentation**: See `backend/API_TESTING_GUIDE.md` for complete Postman testing guide
- **MongoDB Setup**: See `backend/HOW_TO_RUN_MONGODB.md`
- **Setup Guide**: See `backend/SETUP.md`

### Frontend

- **Quick Start**: See `frontend/QUICK_START.md`
- **README**: See `frontend/README.md`

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt for password hashing
- Zod for validation
- ESLint + Prettier

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- React Router
- Axios
- Vite

## 🔑 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user

### Generations
- `POST /generations` - Create generation (protected)
- `GET /generations?limit=5` - Get user's generations (protected)

### Health
- `GET /health` - Health check

See `backend/API_TESTING_GUIDE.md` for complete API documentation.

## 📦 Features

### Backend
✅ JWT-based authentication  
✅ Password hashing with bcrypt  
✅ MongoDB database integration  
✅ Input validation with Zod  
✅ Token-protected routes  
✅ Generation API with simulated delay  
✅ 20% chance "Model overloaded" error handling  
✅ OpenAPI specification  

### Frontend
✅ User signup and login  
✅ JWT token persistence  
✅ Image upload with preview  
✅ Image generation with multiple styles  
✅ Retry logic (up to 3 attempts)  
✅ Abort generation functionality  
✅ Generation history display  
✅ Responsive design  
✅ Accessibility features (keyboard nav, ARIA labels)  

## 🧪 Testing

### Backend API Testing
See `backend/API_TESTING_GUIDE.md` for complete Postman collection and testing guide.

### Quick Test
1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open `http://localhost:3001`
4. Sign up or login
5. Create a generation

## 📝 Environment Variables

### Backend (.env)
```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key
DATABASE_URL=mongodb://localhost:27017/generations_db
NODE_ENV=development
```

### Frontend (.env) - Optional
```env
VITE_API_URL=http://localhost:3000
```

## 🐳 Docker

### MongoDB with Docker
```bash
cd backend
docker-compose -f docker-compose.mongodb.yml up -d
```

### Full Stack with Docker
```bash
cd backend
docker-compose up
```

## 📄 License

ISC

## 👨‍💻 Development

- Backend runs on: `http://localhost:3000`
- Frontend runs on: `http://localhost:3001`
- MongoDB runs on: `localhost:27017`

For detailed setup instructions, see the README files in `backend/` and `frontend/` directories.
