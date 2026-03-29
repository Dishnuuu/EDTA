# EDTA Portfolio - Deployment Guide

This guide covers multiple deployment options for the EDTA Portfolio application.

## 🚀 Quick Deploy Options

### Option 1: Railway (Recommended - Easiest)

1. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway:**
   ```bash
   railway login
   ```

3. **Initialize and Deploy:**
   ```bash
   railway init
   railway up
   ```

4. **Set Environment Variables:**
   ```bash
   railway variables set PORT=5000
   railway variables set NODE_ENV=production
   ```

**Railway will automatically detect your Node.js app and deploy it.**

---

### Option 2: Render

1. **Create a new Web Service** on [Render](https://render.com)

2. **Connect your GitHub repository**

3. **Build Command:**
   ```
   npm install && npm run build
   ```

4. **Start Command:**
   ```
   npx serve dist -p $PORT
   ```

5. **Add Environment Variable:**
   - `PORT`: 5000 (or let Render auto-assign)

---

### Option 3: Vercel (Frontend Only)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **For production:**
   ```bash
   vercel --prod
   ```

**Note:** Vercel deploys only the frontend. For full-stack, use Railway or Render.

---

### Option 4: Docker

1. **Build the Docker image:**
   ```bash
   docker build -t edta-portfolio .
   ```

2. **Run the container:**
   ```bash
   docker run -p 5000:5000 -p 5173:5173 edta-portfolio
   ```

3. **Or use Docker Compose:**
   ```bash
   docker-compose up -d
   ```

---

### Option 5: Heroku

1. **Install Heroku CLI**

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create app:**
   ```bash
   heroku create edta-portfolio
   ```

4. **Deploy:**
   ```bash
   git push heroku main
   ```

---

### Option 6: Self-Hosted (VPS/Dedicated Server)

#### Prerequisites
- Node.js 18+ installed
- PM2 for process management
- Nginx for reverse proxy

#### Steps:

1. **Clone repository:**
   ```bash
   git clone https://github.com/Dishnuuu/EDTA.git
   cd EDTA
   ```

2. **Install dependencies:**
   ```bash
   npm run install:all
   ```

3. **Build frontend:**
   ```bash
   npm run build
   ```

4. **Install PM2:**
   ```bash
   npm install -g pm2
   ```

5. **Start with PM2:**
   ```bash
   pm2 start backend/server.js --name edta-backend
   pm2 startup
   pm2 save
   ```

6. **Configure Nginx** (see `nginx.conf` for reference)

7. **Set up SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## 🔧 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (backend/.env)
```env
PORT=5000
NODE_ENV=production
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email
FRONTEND_URL=https://yourdomain.com
```

---

## 📝 Production Checklist

- [ ] Set all environment variables
- [ ] Build frontend (`npm run build`)
- [ ] Test backend health endpoint (`/health`)
- [ ] Enable HTTPS/SSL
- [ ] Set up domain DNS records
- [ ] Configure CORS for production domain
- [ ] Enable logging/monitoring
- [ ] Set up automatic backups
- [ ] Test login functionality
- [ ] Verify all API endpoints work

---

## 🔍 Troubleshooting

### Backend not starting
```bash
# Check logs
cd backend && npm start

# Verify Node version
node --version  # Should be 18+
```

### Frontend build fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### CORS errors
- Update `FRONTEND_URL` in backend `.env`
- Check CORS configuration in `backend/server.js`

---

## 📞 Support

For issues, create a GitHub issue at: https://github.com/Dishnuuu/EDTA/issues
