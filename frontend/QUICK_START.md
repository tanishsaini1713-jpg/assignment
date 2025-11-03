# Quick Start Guide - Frontend

## Prerequisites

- Node.js 18+ and npm installed
- Backend API running on `http://localhost:3000`

## Setup Steps

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3001`

### 3. Use the Application

1. **Signup/Login**: 
   - Go to `http://localhost:3001`
   - Click "Sign up" or "Sign in"
   - Create an account or login

2. **Generate Images**:
   - Upload an image (optional, max 10MB, JPEG/PNG)
   - Enter a prompt
   - Select a style
   - Click "Generate"
   - Wait for processing (1-2 seconds)
   - If you get "Model overloaded" error, click "Retry" (up to 3 times)

3. **View History**:
   - Recent generations appear in the right sidebar
   - Click any generation to restore its prompt and style

## Features

✅ **Authentication**: Signup, Login, Logout with JWT persistence  
✅ **Image Upload**: Drag & drop or click to upload (max 10MB)  
✅ **Live Preview**: See uploaded image before generation  
✅ **Style Selection**: 5 styles (Realistic, Artistic, Cartoon, Abstract, Vintage)  
✅ **Retry Logic**: Automatic retry for "Model overloaded" errors (up to 3 attempts)  
✅ **Abort**: Cancel generation mid-process  
✅ **History**: View and restore last 5 generations  
✅ **Accessibility**: Full keyboard navigation, ARIA labels, focus states  
✅ **Responsive**: Works on desktop, tablet, and mobile  

## Troubleshooting

### Port 3001 Already in Use

Change the port in `vite.config.ts`:
```typescript
server: {
  port: 3002, // Change this
}
```

### Cannot Connect to Backend

1. Make sure backend is running on `http://localhost:3000`
2. Check your `.env` file:
   ```env
   VITE_API_URL=http://localhost:3000
   ```
3. Make sure CORS is enabled on the backend

### Build Errors

1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Check TypeScript errors:
   ```bash
   npm run build
   ```

## Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory.


