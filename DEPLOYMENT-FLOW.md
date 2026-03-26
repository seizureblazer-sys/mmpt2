# 🔄 Deployment Flow Diagram

## Visual Guide to Deploying Military Patrol Tracking System

---

## Step 1: Prepare Code (Local)

```
Local Machine
    │
    ├─► Update Prisma schema (SQLite → PostgreSQL)
    │
    ├─► Create seed script
    │
    ├─► Add health check to WebSocket service
    │
    ├─► Update WebSocket CORS configuration
    │
    ├─► Update frontend WebSocket connection
    │
    ├─► Create .env.production.example
    │
    └─► Push to GitHub
         │
         ▼
    GitHub Repository
    (military-patrol-tracking-system)
```

---

## Step 2: Deploy Database (Railway)

```
Railway Dashboard
    │
    ├─► Create New Project
    │
    ├─► Provision PostgreSQL
    │
    ├─► Get DATABASE_URL
    │
    └─► Push Schema & Seed Data
         │
         ├─► prisma generate
         ├─► prisma db push
         └─► bun run db:seed
              │
              ▼
         PostgreSQL Database
         (All 10 tables created)
```

---

## Step 3: Deploy WebSocket Service (Railway)

```
Railway Dashboard
    │
    ├─► Create New Project
    │
    ├─► Deploy from GitHub
    │   (Root: mini-services/tracking-service)
    │
    ├─► Set Environment Variables:
    │   ├─ NODE_ENV=production
    │   ├─ PORT=3003
    │   └─ ALLOWED_ORIGINS=https://your-app.vercel.app
    │
    ├─► Get WebSocket URL
    │
    └─► Set Up Keep-Alive (cron-job.org)
         │
         ▼
    WebSocket Service
    (Port 3003)
    wss://your-service.up.railway.app
```

---

## Step 4: Deploy Frontend + API (Vercel)

```
Local Machine
    │
    ├─► Install Vercel CLI
    │
    ├─► Login to Vercel
    │
    ├─► Create .env.production:
    │   ├─ DATABASE_URL=postgresql://...
    │   ├─ NEXT_PUBLIC_WEBSOCKET_URL=https://...
    │   ├─ NODE_ENV=production
    │   └─ ALLOWED_ORIGINS=https://...
    │
    └─► Deploy
         │
         ▼
    Vercel Dashboard
    │
    ├─► Deploy from GitHub
    │
    ├─► Add Environment Variables
    │
    └─► Redeploy
         │
         ▼
    Frontend + API Routes
    https://your-app.vercel.app
```

---

## Step 5: Configure CORS & Test

```
Vercel + Railway Configuration
    │
    ├─► Update Railway ALLOWED_ORIGINS
    │   (Add Vercel URL)
    │
    ├─► Test All Services:
    │   ├─► Frontend loads
    │   ├─► API routes respond
    │   ├─► WebSocket connects
    │   └─► Database queries work
    │
    └─► Test All Features:
        ├─► Patrol login
        ├─► HQ login
        ├─► GPS tracking
        ├─► SOS alerts
        ├─► Video/audio calls
        └─► Real-time updates
```

---

## Final Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     User Browser                        │
│                  (Your Vercel URL)                      │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS (443)
                       ▼
        ┌──────────────────────────────┐
        │       Vercel Platform        │
        │                              │
        │  ┌────────────────────┐     │
        │  │   Frontend         │     │
        │  │   (Next.js)        │     │
        │  └─────────┬──────────┘     │
        │            │                 │
        │  ┌─────────▼──────────┐     │
        │  │   API Routes       │     │
        │  │   (15 endpoints)   │     │
        │  └─────────┬──────────┘     │
        └────────────┼────────────────┘
                     │
        ┌────────────┼────────────────┐
        │            │                │
        ▼            ▼                ▼
   ┌─────────┐ ┌──────────┐  ┌─────────────┐
   │ Railway │ │ Railway  │  │   Railway   │
   │  WebSocket││PostgreSQL│  │ (Database)  │
   │ Service  │ │          │  │             │
   │(Port 3003)│ │ (Port    │  │  (10 Tables)│
   │          │ │  5432)   │  │             │
   └─────────┘ └──────────┘  └─────────────┘
```

---

## Data Flow Examples

### 1. Patrol Login & GPS Tracking

```
Patrol Device
    │
    ├─► POST /api/patrol/login
    │   └─► Vercel API Route
    │       └─► Railway PostgreSQL
    │           └─► Verify Patrol
    │
    ├─► WebSocket: patrol:connect
    │   └─► Railway WebSocket Service
    │       └─► Join patrol room
    │
    └─► WebSocket: patrol:location
        └─► Railway WebSocket Service
            └─► Broadcast to HQ
                └─► HQ Dashboard updates
```

### 2. SOS Alert

```
Patrol Device
    │
    ├─► POST /api/patrol/sos
    │   └─► Vercel API Route
    │       └─► Railway PostgreSQL
    │           └─► Create SOS record
    │
    └─► WebSocket: patrol:sos
        └─► Railway WebSocket Service
            ├─► Broadcast to HQ clients
            └─► Broadcast to nearby patrols
                └─► All dashboards update
```

### 3. Video/Audio Call

```
HQ Dashboard
    │
    ├─► WebSocket: hq:call:patrol
    │   └─► Railway WebSocket Service
    │       └─► Send to patrol device
    │
    ├─► WebSocket: webrtc:offer
    │   └─► Railway WebSocket Service
    │       └─► Forward to patrol
    │
    ├─► WebSocket: webrtc:answer
    │   └─► Railway WebSocket Service
    │       └─► Forward to HQ
    │
    └─► WebSocket: webrtc:ice-candidate
        └─► Railway WebSocket Service
            └─► Exchange both ways
                └─► P2P connection established
```

---

## Environment Variables Flow

```
Development (Local)
    │
    ├─► DATABASE_URL=sqlite:///dev.db
    ├─► NEXT_PUBLIC_WEBSOCKET_URL=/?XTransformPort=3003
    └─► NODE_ENV=development
              │
              ▼
    (Code changes to support both)
              │
              ▼
Production (Vercel + Railway)
    │
    ├─► DATABASE_URL=postgresql://railway...
    ├─► NEXT_PUBLIC_WEBSOCKET_URL=https://railway...
    ├─► NODE_ENV=production
    └─► ALLOWED_ORIGINS=https://vercel...
```

---

## Cost Flow

```
Monthly Usage (Typical: 10-50 users)
    │
    ├─► Vercel (Frontend + API)
    │   ├─► Bandwidth: ~5-10 GB
    │   ├─► Builds: ~50-100 minutes
    │   └─► Cost: $0 (within free tier)
    │
    ├─► Railway WebSocket
    │   ├─► CPU: Minimal
    │   ├─► Memory: ~100MB
    │   ├─► Uptime: 24/7
    │   └─► Cost: $0 (within $5 credit)
    │
    └─► Railway PostgreSQL
        ├─► Storage: ~500MB
        ├─► Connections: ~10-20
        └─► Cost: $0 (within $5 credit)
              │
              ▼
        Total Monthly Cost: $0
```

---

## Maintenance Flow

```
Regular Maintenance (Monthly)
    │
    ├─► Update Dependencies
    │   ├─► bun update
    │   └─► Test build
    │
    ├─► Check Service Health
    │   ├─► Vercel Dashboard
    │   ├─► Railway Dashboard
    │   └─► Health endpoint pings
    │
    ├─► Review Database
    │   ├─► Check storage usage
    │   ├─► Review backups
    │   └─► Clean old data if needed
    │
    ├─► Monitor Logs
    │   ├─► Vercel logs
    │   └─► Railway logs
    │
    └─► Security Check
        ├─► Review access logs
        ├─► Check for vulnerabilities
        └─► Update passwords
```

---

## Quick Reference Flow

```
Start Deployment
      │
      ├─► Push to GitHub
      │
      ├─► Railway: Create PostgreSQL
      │
      ├─► Railway: Create WebSocket
      │
      ├─► Vercel: Deploy
      │
      ├─► Configure Environment Variables
      │
      ├─► Test All Services
      │
      └─► GO LIVE! 🚀
```

---

**This diagram shows the complete deployment flow from local development to production!**
