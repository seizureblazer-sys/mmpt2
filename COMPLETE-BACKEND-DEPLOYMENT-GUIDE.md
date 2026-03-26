# 🚀 Complete Backend Deployment Guide
## Military Patrol Tracking System - Full Stack Deployment

This guide covers deploying **ALL backend functionality** including:
- ✅ Next.js API Routes (REST API)
- ✅ WebSocket Service (Real-time tracking, SOS, video calls)
- ✅ Database (Prisma ORM with all models)
- ✅ File Upload (HQ logos)
- ✅ All backend logic intact

---

## 📋 Backend Architecture Overview

Your application has **TWO backend components** that must both be deployed:

### 1. **Next.js Backend** (Integrated with Frontend)
**Location**: `/src/app/api/` - 15 API routes
**Features**:
- Authentication (Patrol, HQ, Super Admin)
- Patrol management (registration, location updates)
- SOS alerts (create, retrieve, update)
- HQ management (CRUD operations)
- Subscription management
- File uploads (HQ logos)
- Location sync and history

**API Endpoints**:
```
/api/admin/login                     - Super Admin login
/api/admin/hq                        - HQ CRUD operations
/api/admin/hq/[id]                   - HQ by ID
/api/admin/hq/[id]/logo              - HQ logo upload
/api/admin/hq/[id]/subscription      - Subscription management
/api/admin/subscriptions/plans       - Subscription plans
/api/patrol/register                 - Patrol registration
/api/patrol/start                    - Start patrol session
/api/patrol/location                 - GPS location updates
/api/patrol/location/sync            - Offline location sync
/api/patrol/sos                      - SOS alerts (GET/POST)
/api/hq/patrols                      - Get HQ patrols
/api/hq/by-code/[code]               - Get HQ by code
/api/hq/sos                          - HQ SOS management
```

### 2. **WebSocket Service** (Standalone)
**Location**: `/mini-services/tracking-service/index.ts`
**Port**: 3003
**Features**:
- Real-time GPS tracking
- Live map updates
- SOS alert broadcasting
- WebRTC video/audio call signaling
- Patrol status synchronization
- Offline buffer syncing

**WebSocket Events**:
```
hq:connect                      - HQ dashboard connects
patrol:connect                  - Patrol connects
patrol:location                 - GPS updates
patrol:start                    - Start patrol
patrol:stop                     - Stop patrol
patrol:sos                      - SOS alert
hq:call:patrol                  - Initiate call
webrtc:offer                    - WebRTC offer
webrtc:answer                   - WebRTC answer
webrtc:ice-candidate            - ICE candidates
patrol:sync:buffered            - Offline sync
```

---

## 🎯 Recommended Deployment Strategy

### **Option A: Vercel + Railway (100% Free)** ⭐ RECOMMENDED

**Why this combination?**
- ✅ Vercel natively supports Next.js API routes
- ✅ Railway supports background WebSocket services
- ✅ Both provide free SSL certificates
- ✅ Auto-scaling and monitoring included
- ✅ Zero cost for typical usage

**Architecture**:
```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│   Frontend      │         │  Next.js API     │         │   PostgreSQL    │
│   (Vercel)      │─────►   │  Routes          │─────►   │   (Railway)     │
│   Port 443      │         │  (Vercel)        │         │   Port 5432     │
└─────────────────┘         └──────────────────┘         └─────────────────┘
        │                                                        │
        │ WebSocket (wss://)                                     │
        └────────────────────────────────────────────────────────┘
                          │
                          ▼
                  ┌──────────────────┐
                  │  WebSocket       │
                  │  Service         │
                  │  (Railway)       │
                  │  Port 3003       │
                  └──────────────────┘
```

---

## 📝 Step-by-Step Deployment Guide

### PHASE 1: Prepare Your Code

#### Step 1.1: Initialize Git Repository

```bash
cd /home/z/my-project

# Create .gitignore if not exists
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Next.js
.next/
out/
build/
dist/

# Production
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Misc
.DS_Store
*.pem
.vercel
.netlify

# Debug
debug.log*
dev.log

# Environment
.env.local
.env.development.local
.env.test.local
.env.production.local

# Prisma
prisma/migrations/
db/*.db
db/*.db-journal

# Mini services
mini-services/*/node_modules/
mini-services/*/*.pid
mini-services/*/*.log
EOF

# Initialize Git
git init
git add .
git commit -m "Initial commit - Full stack Military Patrol System"
```

#### Step 1.2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `military-patrol-tracking-system`
3. Make it **Private** (recommended for security)
4. Click **Create repository**
5. Copy the repository URL

#### Step 1.3: Push to GitHub

```bash
# Replace with your GitHub URL
git remote add origin https://github.com/YOUR_USERNAME/military-patrol-tracking-system.git
git branch -M main
git push -u origin main
```

---

### PHASE 2: Deploy Database to Railway

#### Step 2.1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click **"Start a new project"**
3. Sign up with **GitHub** (recommended)
4. Verify your email
5. You get **$5 free credit/month** (enough for small services)

#### Step 2.2: Create PostgreSQL Database

1. In Railway dashboard, click **"New Project"**
2. Select **"Provision PostgreSQL"**
3. Wait for database to be ready (green indicator)
4. Click on the PostgreSQL service

#### Step 2.3: Get Database Connection URL

1. In PostgreSQL service, go to **Variables** tab
2. Find `DATABASE_URL` (starts with `postgresql://`)
3. Click to copy it
4. **Save this URL** - you'll need it later

**Example**:
```
postgresql://postgres:password@containers-us-west-1.railway.app:5432/railway
```

#### Step 2.4: Update Prisma Schema for PostgreSQL

Your current schema uses SQLite. We need to update it for PostgreSQL:

```bash
cd /home/z/my-project

# Edit prisma/schema.prisma
nano prisma/schema.prisma
```

**Change line 9** from:
```prisma
provider = "sqlite"
```
to:
```prisma
provider = "postgresql"
```

**Save and exit** (Ctrl+X, then Y, then Enter)

#### Step 2.5: Push Schema to Railway Database

```bash
# Set DATABASE_URL temporarily
export DATABASE_URL="your-railway-database-url-here"

# Generate Prisma Client for PostgreSQL
bunx prisma generate

# Push schema to database
bunx prisma db push

# Verify schema
bunx prisma studio
# (Press Ctrl+C to close)
```

#### Step 2.6: Seed Initial Data

Create seed script:

```bash
cat > prisma/seed.ts << 'EOF'
import { db } from '@/lib/db';

async function seed() {
  console.log('🌱 Starting database seed...');

  // Create default HQ
  const hq = await db.hQ.upsert({
    where: { code: '8993' },
    update: {},
    create: {
      name: 'HQ Command Center',
      code: '8993',
      displayName: 'HQ Command Center',
      isActive: true,
      isApproved: true,
    },
  });

  console.log('✅ HQ created:', hq.name);

  // Create default camp
  const camp = await db.camp.upsert({
    where: { id: 'camp-1' },
    update: {},
    create: {
      id: 'camp-1',
      name: 'Base Camp Alpha',
      unit: '10th Division',
      hqId: hq.id,
      latitude: 40.7128,
      longitude: -74.0060,
      description: 'Main base camp',
    },
  });

  console.log('✅ Camp created:', camp.name);

  // Create default patrol
  const patrol = await db.patrol.upsert({
    where: { code: '1526' },
    update: {},
    create: {
      code: '1526',
      name: 'Patrol Unit Alpha',
      campId: camp.id,
      hqId: hq.id,
      unit: '10th Division',
      strength: 4,
      status: 'idle',
    },
  });

  console.log('✅ Patrol created:', patrol.name);

  // Create subscription plans
  const plans = [
    {
      name: '72 hours - Basic',
      description: 'Basic 72-hour patrol tracking',
      price: 0,
      durationDays: 3,
      features: JSON.stringify([
        'Real-time GPS tracking',
        'SOS alerts',
        'Basic reporting'
      ]),
    },
    {
      name: '72 hours - Pro',
      description: 'Professional 72-hour patrol tracking',
      price: 9.99,
      durationDays: 3,
      features: JSON.stringify([
        'Real-time GPS tracking',
        'SOS alerts',
        'Video/audio calls',
        'Advanced reporting',
        'Historical data'
      ]),
    },
    {
      name: '30 Days - Pro',
      description: 'Monthly professional tracking',
      price: 49.99,
      durationDays: 30,
      features: JSON.stringify([
        'Real-time GPS tracking',
        'SOS alerts',
        'Video/audio calls',
        'Advanced reporting',
        'Historical data',
        'Priority support'
      ]),
    },
    {
      name: '1 Year - Enterprise',
      description: 'Annual enterprise solution',
      price: 499.99,
      durationDays: 365,
      features: JSON.stringify([
        'Real-time GPS tracking',
        'SOS alerts',
        'Video/audio calls',
        'Advanced reporting',
        'Historical data',
        'Priority support',
        'Unlimited patrols',
        'Custom integrations'
      ]),
    },
  ];

  for (const plan of plans) {
    await db.subscriptionPlan.upsert({
      where: { name: plan.name },
      update: {},
      create: plan,
    });
  }

  console.log('✅ Subscription plans created');

  console.log('🎉 Seeding complete!');
}

seed()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
EOF

# Run seed
bun run prisma/seed.ts
```

---

### PHASE 3: Deploy WebSocket Service to Railway

#### Step 3.1: Create Railway Project for WebSocket

1. Go to [railway.app](https://railway.app)
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository
4. Important: Set **Root Directory** to: `mini-services/tracking-service`
5. Click **"Deploy Now"**

#### Step 3.2: Configure WebSocket Service

1. After deployment starts, click on the service
2. Go to **Settings** tab
3. Set these environment variables:

```
NODE_ENV=production
PORT=3003
```

4. Go to **Networking** tab
5. Note the **Public URL** (e.g., `https://tracking-service.up.railway.app`)
6. **Save this URL** - you'll need it for WebSocket connections

#### Step 3.3: Keep WebSocket Service Active

Railway free tier services sleep after 30 minutes of inactivity. To keep it active:

1. Add a health check endpoint to your WebSocket service:

```bash
cat > mini-services/tracking-service/health-check.ts << 'EOF'
import http from 'http';

export function setupHealthCheck(server: http.Server) {
  server.on('request', (req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }));
    }
  });
}
EOF
```

2. Update `mini-services/tracking-service/index.ts` to include health check:

```bash
# Add this after line 11 (after httpServer is created):
import { setupHealthCheck } from './health-check';
setupHealthCheck(httpServer);
```

3. Set up a cron job to ping the service every 10 minutes:
   - Use [cron-job.org](https://cron-job.org) (free)
   - URL: `https://your-tracking-service-url.railway.app/health`
   - Schedule: Every 10 minutes

---

### PHASE 4: Deploy Frontend + API Routes to Vercel

#### Step 4.1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 4.2: Login to Vercel

```bash
vercel login
```

Follow the browser authentication steps.

#### Step 4.3: Create Environment File

```bash
# Get your Railway URLs from Phase 2 and Phase 3
# DATABASE_URL from Railway PostgreSQL
# WEBSOCKET_URL from Railway WebSocket service

cat > .env.production << 'EOF'
DATABASE_URL=postgresql://user:password@host:port/database
NEXT_PUBLIC_WEBSOCKET_URL=https://your-tracking-service.up.railway.app
NODE_ENV=production
EOF
```

**Important**: Replace the values with your actual Railway URLs!

#### Step 4.4: Deploy to Vercel

```bash
cd /home/z/my-project
vercel --prod --yes
```

This will:
- Detect Next.js project
- Build both frontend and backend
- Deploy to Vercel
- Provide a URL like: `https://military-patrol-system.vercel.app`

#### Step 4.5: Configure Environment Variables in Vercel

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add these variables:

```
DATABASE_URL = postgresql://user:password@host:port/database
NEXT_PUBLIC_WEBSOCKET_URL = https://your-tracking-service.up.railway.app
NODE_ENV = production
```

5. Click **Save**
6. Redeploy:
```bash
vercel --prod
```

---

### PHASE 5: Configure CORS and Security

#### Step 5.1: Update WebSocket CORS

Your Railway WebSocket service needs to allow requests from your Vercel domain.

Edit `mini-services/tracking-service/index.ts`:

```typescript
// Find the Socket.IO server configuration (around line 14)
// Update the cors configuration:
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: [
      'https://your-vercel-app.vercel.app',
      'http://localhost:3000'
    ],
    methods: ['GET', 'POST'],
    credentials: true
  }
});
```

Replace `your-vercel-app.vercel.app` with your actual Vercel URL.

#### Step 5.2: Update Frontend WebSocket Connection

Edit `src/app/page.tsx` to use the production WebSocket URL:

```typescript
// Find where socket is initialized
const socket = io('/', {
  path: '/',
  transports: ['websocket', 'polling'],
  forceNew: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
});

// Change to:
const WEBSOCKET_URL = process.env.NEXT_PUBLIC_WEBSOCKET_URL || '/';

const socket = io(WEBSOCKET_URL, {
  path: '/',
  transports: ['websocket', 'polling'],
  forceNew: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  secure: process.env.NODE_ENV === 'production', // Use wss:// in production
});
```

#### Step 5.3: Remove XTransformPort in Production

The `XTransformPort` query parameter is only for local development. In production, WebSocket connects directly to Railway.

Check your code and ensure WebSocket connections use the full Railway URL in production.

---

### PHASE 6: Verify Deployment

#### Step 6.1: Check All Services

**Frontend (Vercel)**:
- Visit your Vercel URL
- Should see the landing page
- Try logging in with code `1526` (Patrol)

**API Routes (Vercel)**:
- Test API endpoints:
```bash
# Test HQ endpoint
curl https://your-app.vercel.app/api/hq/by-code/8993

# Test patrol endpoint (if you have patrol ID)
curl https://your-app.vercel.app/api/patrol/sos
```

**WebSocket Service (Railway)**:
- Go to Railway dashboard
- Check if service is running (green)
- View logs for any errors

**Database (Railway)**:
- Go to Railway dashboard
- Check PostgreSQL service
- View data in "Query" tab

#### Step 6.2: Test All Backend Features

**1. Authentication**:
- ✅ Patrol login (code: 1526)
- ✅ HQ login (code: 8993)
- ✅ Super Admin login (code: 92481526, password: admin123)

**2. Patrol Operations**:
- ✅ Register new patrol
- ✅ Start patrol session
- ✅ Update GPS location
- ✅ Stop patrol session
- ✅ Sync offline locations

**3. SOS Alerts**:
- ✅ Create SOS alert
- ✅ Retrieve active alerts
- ✅ Update SOS status

**4. Real-time Features (WebSocket)**:
- ✅ HQ connects to dashboard
- ✅ Patrol connects
- ✅ GPS updates appear in real-time
- ✅ SOS alerts broadcast immediately
- ✅ Video/audio call signaling works

**5. HQ Management**:
- ✅ Create new HQ
- ✅ Upload HQ logo
- ✅ Update HQ details
- ✅ Manage HQ subscriptions

**6. Subscription Management**:
- ✅ Retrieve subscription plans
- ✅ Create subscription for HQ
- ✅ Check subscription status

---

## 🔧 Alternative Deployment Options

### Option B: Render.com (Alternative to Railway)

If you prefer Render:

#### Deploy Backend API + WebSocket on Render

1. **Create Render Account**: [render.com](https://render.com)
2. **Create Web Service** for Next.js:
   - Connect GitHub repository
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Free tier available

3. **Create PostgreSQL Database**:
   - Free tier: 90 days, then $7/month
   - Or use external PostgreSQL

4. **Create Background Worker** for WebSocket:
   - Same repository
   - Root directory: `mini-services/tracking-service`
   - Start Command: `bun index.ts`

### Option C: Self-Hosted (VPS/Dedicated Server)

If you have a VPS (DigitalOcean, Linode, AWS):

#### Prerequisites
- Ubuntu 20.04+ server
- Domain name
- SSH access

#### Setup Steps

```bash
# 1. Update server
ssh user@your-server
sudo apt update && sudo apt upgrade -y

# 2. Install Node.js and Bun
curl -fsSL https://bun.sh/install | bash
source ~/.bashrc

# 3. Install PM2 (process manager)
npm install -g pm2

# 4. Clone repository
git clone https://github.com/YOUR_USERNAME/military-patrol-tracking-system.git
cd military-patrol-tracking-system

# 5. Install dependencies
bun install

# 6. Setup environment
nano .env.production
# Add your DATABASE_URL and other variables

# 7. Setup PostgreSQL
sudo apt install postgresql postgresql-contrib -y
sudo -u postgres createuser --interactive
sudo -u postgres createdb military_patrol

# 8. Push schema
export DATABASE_URL="postgresql://user:password@localhost:5432/military_patrol"
bunx prisma generate
bunx prisma db push
bunx prisma/seed.ts

# 9. Build Next.js
bun run build

# 10. Start Next.js with PM2
pm2 start npm --name "military-patrol-frontend" -- start

# 11. Start WebSocket service with PM2
cd mini-services/tracking-service
pm2 start bun --name "military-patrol-websocket" -- index.ts

# 12. Setup Nginx reverse proxy
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/military-patrol
```

**Nginx configuration**:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /socket.io/ {
        proxy_pass http://localhost:3003;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/military-patrol /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# 13. Setup SSL with Certbot
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

---

## 📊 Cost Comparison

| Deployment Option | Frontend | API Routes | WebSocket | Database | Monthly Cost |
|-------------------|----------|------------|-----------|----------|--------------|
| **Vercel + Railway** | Free | Free | Free | Free | **$0** |
| Render | Free | Free | Free | $7 (after 90 days) | **$7** |
| Self-Hosted (VPS)** | $5 | $5 | $5 | Included | **$5-20** |

**Vercel + Railway is the ONLY 100% free option.**

---

## 🔒 Security Checklist

Before going live, ensure:

- [ ] Change default passwords
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS (automatic on Vercel/Railway)
- [ ] Set up CORS properly
- [ ] Implement rate limiting
- [ ] Add authentication middleware
- [ ] Regular database backups
- [ ] Monitor logs for suspicious activity
- [ ] Keep dependencies updated
- [ ] Use private GitHub repository

---

## 🚀 Quick Deployment Commands

```bash
# 1. Push to GitHub
git add .
git commit -m "Production ready"
git push origin main

# 2. Deploy to Vercel
vercel login
vercel --prod --yes

# 3. Deploy WebSocket to Railway (via UI)
# Go to railway.app and deploy from GitHub

# 4. Deploy Database to Railway (via UI)
# Provision PostgreSQL in Railway

# 5. Configure environment variables in Vercel
# Add DATABASE_URL and NEXT_PUBLIC_WEBSOCKET_URL

# 6. Redeploy
vercel --prod

# 7. Test everything!
```

---

## 📝 Environment Variables Reference

Copy this and fill in your values:

```bash
# Vercel Environment Variables
DATABASE_URL=postgresql://user:password@host:port/database
NEXT_PUBLIC_WEBSOCKET_URL=https://your-tracking-service.up.railway.app
NODE_ENV=production

# Railway WebSocket Service
NODE_ENV=production
PORT=3003

# Railway PostgreSQL
# (Auto-configured, no manual setup needed)
```

---

## 🎉 Congratulations!

Your Military Patrol Tracking System is now fully deployed with:

✅ **Complete Backend API** - All 15 API routes operational
✅ **Real-time WebSocket** - Live tracking and SOS alerts
✅ **Database** - PostgreSQL with all models
✅ **File Uploads** - HQ logo management
✅ **SSL Certificates** - Secure HTTPS connections
✅ **Auto-scaling** - Handles traffic automatically
✅ **Monitoring** - Built-in logs and dashboards
✅ **100% Free** - No monthly costs

**Access Your System:**
- Frontend: `https://your-app.vercel.app`
- API Routes: `https://your-app.vercel.app/api/*`
- WebSocket: `wss://your-tracking-service.up.railway.app`
- Database: Managed by Railway

---

**Last Updated**: 2025
**Version**: 2.0 - Complete Backend Deployment
**Status**: ✅ Production Ready

---

*This guide ensures ALL backend functionality is deployed and operational. No backend logic is excluded!*
