# EDTA Portfolio - Full Stack Application

A modern, interactive portfolio website for the EDTA creative collective, featuring a React frontend with Express.js backend and Firebase database integration.

## 🚀 Features

- **Interactive Team Gallery** - Browse EDTA members with smooth animations
- **Member Profiles** - Detailed portfolio pages for each member
- **Authentication System** - Secure login for team members
- **Profile Editing** - Members can update their own profiles
- **Real-time Database** - Firebase Firestore integration
- **Responsive Design** - Works on all devices
- **Particle Background** - Dynamic visual effects
- **Cursor Glow Effect** - Interactive mouse tracking

## 📁 Project Structure

```
edta--main/
├── components/          # React components
├── backend/             # Express.js API server
│   ├── routes/          # API route handlers
│   ├── middleware/      # Custom middleware
│   └── server.js        # Main server file
├── api.ts               # Frontend API client
├── firebase.ts          # Firebase configuration
├── types.ts             # TypeScript type definitions
└── data.ts              # Initial member data
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Firebase account (for production database)

### 1. Frontend Setup

```bash
cd edta--main
npm install
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Environment Configuration

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

#### Backend (.env)
```env
PORT=5000
NODE_ENV=development
FIREBASE_PROJECT_ID=edta-portfolio
FIREBASE_PRIVATE_KEY=your_private_key_here
FIREBASE_CLIENT_EMAIL=your_client_email_here
FRONTEND_URL=http://localhost:5173
```

### 4. Firebase Setup (Optional)

For production database integration:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (edta-portfolio)
3. Navigate to **Project Settings** > **Service Accounts**
4. Click **Generate New Private Key**
5. Save the JSON file securely
6. Copy the `private_key` and `client_email` to your backend `.env`

**Note:** The app works in mock mode without Firebase credentials for development.

## 🏃 Running the Application

### Option 1: Run Separately (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
npm run dev
```
App runs on http://localhost:5173

### Option 2: Run Frontend Only (Mock Mode)
```bash
npm run dev
```
Uses fallback data without backend connection.

## 📡 API Endpoints

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get single member
- `POST /api/members` - Create new member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

## 🔐 Default Login Credentials

All team members use the password: `password`

- Eshaan (Creative Director)
- Dishnu (Lead Developer)
- Thamju (Sound Engineer)
- Akshay (3D Artist)
- Abhiram (Motion Designer)
- Adhithia (Systems Architect)

## 🧪 Testing

### Test Backend API
```bash
# Health check
curl http://localhost:5000/health

# Get all members
curl http://localhost:5000/api/members

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"Eshaan","password":"password"}'
```

## 📦 Build

```bash
npm run build
```

Production files will be in the `dist/` directory.

## 🚢 Deployment

### Frontend
Deploy the `dist` folder to any static hosting:
- Vercel
- Netlify
- Firebase Hosting

### Backend
Deploy to a Node.js hosting service:
- Railway
- Render
- Heroku
- Google Cloud Run

## 🎨 Tech Stack

**Frontend:**
- React 18
- TypeScript
- Framer Motion
- Lucide Icons
- Vite

**Backend:**
- Express.js
- Firebase Admin SDK
- CORS

**Database:**
- Firebase Firestore

## 📝 License

ISC

## 👥 Team

EDTA Collective - Digital Innovation & Creative Technology
