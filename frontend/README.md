# Image Generation Studio - Frontend

A React + TypeScript + Tailwind CSS frontend application for image generation with authentication.

## Features

- **User Authentication**: Signup and Login with JWT token persistence
- **Image Generation Studio**: Upload images, enter prompts, select styles, and generate images
- **Retry Logic**: Automatic retry handling for "Model overloaded" errors (up to 3 attempts)
- **Generation History**: View and restore previous generations
- **Accessibility**: Full keyboard navigation, ARIA labels, and focus states
- **Responsive Design**: Works on desktop and mobile devices

## Setup

### Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:3000`

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (optional, defaults to `http://localhost:3000`):
   ```env
   VITE_API_URL=http://localhost:3000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3001`

## Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Login.tsx        # Login form
│   │   ├── Signup.tsx      # Signup form
│   │   ├── ImageGenerationStudio.tsx  # Main generation interface
│   │   └── ProtectedRoute.tsx         # Route protection
│   ├── context/
│   │   └── AuthContext.tsx # Authentication context
│   ├── services/
│   │   └── api.ts          # API service layer
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Tailwind CSS styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Usage

### Authentication

1. **Signup**: Create a new account with email and password (min 6 characters)
2. **Login**: Sign in with your credentials
3. **Session**: Your session is persisted in localStorage

### Image Generation

1. **Upload Image** (Optional): Click the upload area and select a JPEG/PNG image (max 10MB)
2. **Enter Prompt**: Describe the image you want to generate
3. **Select Style**: Choose from available styles (Realistic, Artistic, Cartoon, Abstract, Vintage)
4. **Generate**: Click the Generate button and wait for processing
5. **Retry**: If you get a "Model overloaded" error, click Retry (up to 3 attempts)
6. **Abort**: Click Abort to cancel an in-progress generation

### Generation History

- View your last 5 generations in the right sidebar
- Click any generation to restore its prompt and style to the form
- Images show thumbnails and timestamps

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Environment Variables

- `VITE_API_URL` - Backend API URL (default: `http://localhost:3000`)

## Accessibility Features

- ✅ Full keyboard navigation
- ✅ Focus states on all interactive elements
- ✅ ARIA labels and roles
- ✅ Screen reader support
- ✅ Semantic HTML
- ✅ Error announcements with `aria-live`

## Responsive Design

- Desktop: Full layout with generation form and history sidebar
- Mobile: Stacked layout optimized for small screens
- Tablet: Adaptive grid layout

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)


