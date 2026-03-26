# 📚 Configuration Quick Reference
## Railway + Vercel - Visual Guide

---

## 🎯 The Big Picture

```
Your Application (Military Patrol Tracking System)
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
   Railway                 Vercel
   (Backend)              (Frontend)
        │                       │
        │                       │
   ┌────┴────┐              ┌───┴───┐
   │         │              │       │
   ▼         ▼              ▼       ▼
PostgreSQL  WebSocket    Frontend  API
  Database   Service       UI     Routes
   (5432)    (3003)       (443)   (API)
```

---

## 🚂 Railway Configuration

### What Railway Hosts:
- ✅ **PostgreSQL Database** (Your data)
- ✅ **WebSocket Service** (Real-time features)

### Railway URLs You'll Get:

1. **DATABASE_URL**
   ```
   postgresql://postgres:password@containers-us-west-1.railway.app:5432/railway
   ```
   - Get from: PostgreSQL Service → Variables tab
   - Use for: Vercel environment variable

2. **WebSocket URL**
   ```
   https://tracking-service-abc123.up.railway.app
   ```
   - Get from: WebSocket Service → Networking tab
   - Use for: Vercel environment variable

3. **Health Check URL**
   ```
   https://tracking-service-abc123.up.railway.app/health
   ```
   - Use for: Keep-alive monitoring

---

## ▲ Vercel Configuration

### What Vercel Hosts:
- ✅ **Frontend** (React/Next.js UI)
- ✅ **API Routes** (15 backend endpoints)

### Vercel URLs You'll Get:

1. **Production URL**
   ```
   https://military-patrol-system.vercel.app
   ```
   - This is your app's public URL
   - Share this with users

2. **API Base URL**
   ```
   https://military-patrol-system.vercel.app/api
   ```
   - All API routes are under `/api`
   - Example: `https://...vercel.app/api/hq/by-code/8993`

3. **Preview URLs** (for each branch)
   ```
   https://branch-name.military-patrol-system.vercel.app
   ```

---

## 🔗 How They Connect

```
User Browser
     │
     │ 1. User visits Vercel URL
     ▼
Vercel Frontend
     │
     ├─► 2. API Routes call Railway Database
     │    (uses DATABASE_URL)
     │
     └─► 3. WebSocket connects to Railway Service
          (uses NEXT_PUBLIC_WEBSOCKET_URL)
```

---

## 📝 Step-by-Step Configuration Flow

### Phase 1: Railway Setup (20 minutes)

```
Step 1: Create Railway Account
        │
        ▼
Step 2: Deploy PostgreSQL Database
        │
        ├─► Copy DATABASE_URL
        │
        ├─► Push schema: bunx prisma db push
        │
        └─► Seed data: bun run db:seed
        │
        ▼
Step 3: Deploy WebSocket Service
        │
        ├─► Set root: mini-services/tracking-service
        │
        ├─► Add vars: NODE_ENV, PORT, ALLOWED_ORIGINS
        │
        ├─► Copy WebSocket URL
        │
        └─► Test health: curl /health
        │
        ▼
Step 4: Set Up Keep-Alive
        │
        └─► Create cron job at cron-job.org
```

### Phase 2: Vercel Setup (10 minutes)

```
Step 1: Create Vercel Account
        │
        ▼
Step 2: Install CLI
        │
        └─► npm install -g vercel
        │
        ▼
Step 3: Deploy Project
        │
        ├─► vercel login
        │
        ├─► vercel --prod --yes
        │
        └─► Copy Production URL
        │
        ▼
Step 4: Add Environment Variables
        │
        ├─► DATABASE_URL = (from Railway)
        │
        ├─► NEXT_PUBLIC_WEBSOCKET_URL = (from Railway)
        │
        ├─► NODE_ENV = production
        │
        ├─► ALLOWED_ORIGINS = (Vercel URL)
        │
        └─► Redeploy: vercel --prod
        │
        ▼
Step 5: Update Railway CORS
        │
        └─► Add ALLOWED_ORIGINS in Railway WebSocket
```

---

## 🎯 Configuration Summary Table

| Service | Component | URL | Purpose |
|---------|-----------|-----|---------|
| **Railway** | PostgreSQL | `postgresql://...` | DATABASE_URL for Vercel |
| **Railway** | WebSocket | `https://...railway.app` | NEXT_PUBLIC_WEBSOCKET_URL |
| **Railway** | Health | `https://...railway.app/health` | Keep-alive monitoring |
| **Vercel** | Frontend | `https://...vercel.app` | Main app URL |
| **Vercel** | API Routes | `https://...vercel.app/api` | Backend API |

---

## 🔑 Environment Variables Mapping

```
Railway PostgreSQL Variables:
    ↓
DATABASE_URL
    ↓
Vercel Environment Variable
    ↓
Used by Next.js API Routes

───────────────────────────────

Railway WebSocket Variables:
    ↓
NEXT_PUBLIC_WEBSOCKET_URL
    ↓
Vercel Environment Variable
    ↓
Used by Frontend WebSocket Client

───────────────────────────────

Vercel Production URL:
    ↓
ALLOWED_ORIGINS
    ↓
Railway WebSocket Environment Variable
    ↓
Used for CORS Configuration
```

---

## ✅ Configuration Checklist

### Railway
- [ ] Account created at railway.app
- [ ] PostgreSQL service provisioned
- [ ] DATABASE_URL copied from Variables tab
- [ ] Schema pushed: `bunx prisma db push`
- [ ] Database seeded: `bun run db:seed`
- [ ] WebSocket service deployed (root: `mini-services/tracking-service`)
- [ ] WebSocket URL copied from Networking tab
- [ ] Environment variables added:
  - [ ] NODE_ENV = production
  - [ ] PORT = 3003
  - [ ] ALLOWED_ORIGINS = (Vercel URL - add later)
- [ ] Health check tested: `curl https://.../health`
- [ ] Cron job created at cron-job.org

### Vercel
- [ ] Account created at vercel.com
- [ ] CLI installed: `npm install -g vercel`
- [ ] Logged in: `vercel login`
- [ ] Project deployed: `vercel --prod --yes`
- [ ] Production URL obtained
- [ ] Environment variables added (for ALL environments):
  - [ ] DATABASE_URL = (Railway PostgreSQL URL)
  - [ ] NEXT_PUBLIC_WEBSOCKET_URL = (Railway WebSocket URL)
  - [ ] NODE_ENV = production (Production only)
  - [ ] ALLOWED_ORIGINS = (Vercel URL)
- [ ] Redeployed after adding variables

### Final Steps
- [ ] Updated Railway WebSocket ALLOWED_ORIGINS with Vercel URL
- [ ] Tested frontend: `curl https://your-app.vercel.app`
- [ ] Tested API: `curl https://your-app.vercel.app/api/hq/by-code/8993`
- [ ] Tested WebSocket: `curl https://...railway.app/health`
- [ ] Tested database: `psql $DATABASE_URL -c "SELECT * FROM HQ;"`

---

## 🎯 URLs You'll Need to Save

After configuration, save these in a safe place:

```
Railway:
├─ DATABASE_URL: postgresql://...
├─ WebSocket URL: https://...railway.app
└─ Health URL: https://...railway.app/health

Vercel:
├─ Production URL: https://...vercel.app
├─ API Base URL: https://...vercel.app/api
└─ Dashboard: https://vercel.com/dashboard/...

Access Codes:
├─ Patrol: 1526
├─ HQ: 8993
└─ Super Admin: 92481526 / admin123
```

---

## 🔧 Quick Commands

### Railway Commands
```bash
# Connect to database
psql $DATABASE_URL

# Test WebSocket health
curl https://your-websocket.railway.app/health

# Push schema changes
bunx prisma db push

# Seed database
bun run db:seed
```

### Vercel Commands
```bash
# Deploy to production
vercel --prod

# View logs
vercel logs --follow

# List deployments
vercel list

# Redeploy
vercel --prod --force
```

### Testing Commands
```bash
# Test frontend
curl https://your-app.vercel.app

# Test API
curl https://your-app.vercel.app/api/hq/by-code/8993

# Test WebSocket
curl https://your-websocket.railway.app/health

# Test database
psql $DATABASE_URL -c "SELECT name, code FROM HQ;"
```

---

## 📊 Service Status After Configuration

| Service | Platform | URL | Status |
|---------|----------|-----|--------|
| PostgreSQL | Railway | `postgresql://...` | ☐ Running (green) |
| WebSocket | Railway | `https://...railway.app` | ☐ Running (green) |
| Frontend | Vercel | `https://...vercel.app` | ☐ Deployed |
| API Routes | Vercel | `https://...vercel.app/api` | ☐ Deployed |

Fill in your actual URLs and check off ☑ when operational.

---

## 🎉 Configuration Complete!

When all checklist items are checked:

✅ **Railway** is configured and running
✅ **Vercel** is configured and deployed
✅ **Environment variables** are set correctly
✅ **Services are connected** and communicating
✅ **Your app is live** and accessible!

---

## 📚 Related Documentation

- `CONFIGURE-RAILWAY.md` - Detailed Railway configuration
- `CONFIGURE-VERCEL.md` - Detailed Vercel configuration
- `SIMPLE-DEPLOY-GUIDE.md` - Complete deployment guide
- `QUICK-FIX.md` - Quick fixes for common issues

---

**Both Railway and Vercel configuration complete! 🚀**
