# 🚀 Deploy Now - Vercel + Railway (100% Free)
## Military Patrol Tracking System - Complete Deployment Guide

This guide will walk you through deploying the entire system with **ALL backend functionality** in approximately 30-45 minutes.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] GitHub account (free) - [github.com](https://github.com)
- [ ] Vercel account (free) - [vercel.com](https://vercel.com)
- [ ] Railway account (free with $5 credit) - [railway.app](https://railway.app)
- [ ] Git installed on your local machine
- [ ] Bun runtime installed (already in use)

---

## 🎯 Architecture Overview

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

## 📝 Phase 1: Prepare Code Repository (5 minutes)

### Step 1.1: Initialize Git (if not already done)

```bash
cd /home/z/my-project

# Check if git is initialized
if [ ! -d .git ]; then
  git init
  git add .
  git commit -m "Initial commit - Military Patrol Tracking System"
fi
```

### Step 1.2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `military-patrol-tracking-system`
3. Make it **Private** (recommended for security)
4. Click **Create repository**
5. Copy the repository URL

### Step 1.3: Push to GitHub

```bash
# Replace with your GitHub URL
git remote add origin https://github.com/YOUR_USERNAME/military-patrol-tracking-system.git
git branch -M main
git push -u origin main
```

---

## 📝 Phase 2: Deploy Database to Railway (10 minutes)

### Step 2.1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click **"Start a new project"**
3. Sign up with **GitHub** (recommended)
4. Verify your email
5. You get **$5 free credit/month**

### Step 2.2: Create PostgreSQL Database

1. In Railway dashboard, click **"New Project"**
2. Select **"Provision PostgreSQL"**
3. Wait for database to be ready (green indicator)
4. Click on the PostgreSQL service to open it

### Step 2.3: Get Database Connection URL

1. In PostgreSQL service, go to **Variables** tab
2. Find `DATABASE_URL` (starts with `postgresql://`)
3. Click to copy it
4. **Save this URL** - you'll need it later

**Example format:**
```
postgresql://postgres:randompassword@containers-us-west-1.railway.app:5432/railway
```

### Step 2.4: Push Schema to Railway Database

```bash
cd /home/z/my-project

# Set DATABASE_URL temporarily
export DATABASE_URL="your-railway-database-url-here"

# Generate Prisma Client for PostgreSQL
bunx prisma generate

# Push schema to database
bunx prisma db push

# Verify schema (press Ctrl+C to exit)
bunx prisma studio
```

### Step 2.5: Seed Initial Data

```bash
# Run seed script
export DATABASE_URL="your-railway-database-url-here"
bun run db:seed
```

You should see:
```
🌱 Starting database seed...
✅ HQ created: HQ Command Center
✅ Camp created: Base Camp Alpha
✅ Patrol created: Patrol Unit Alpha
✅ Subscription plans created
✅ Super Admin created: superadmin
   Default password: admin123
   ⚠️  Remember to change this in production!
🎉 Seeding complete!
```

### Step 2.6: Verify Database

```bash
# Connect to database and verify tables
psql $DATABASE_URL -c "\dt"

# You should see these tables:
# Camp, Patrol, PatrolSession, LocationHistory,
# BufferedLocation, SOSAlert, HQ, SubscriptionPlan,
# Subscription, SuperAdmin
```

---

## 📝 Phase 3: Deploy WebSocket Service to Railway (10 minutes)

### Step 3.1: Create New Railway Project for WebSocket

1. Go to [railway.app](https://railway.app) dashboard
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your `military-patrol-tracking-system` repository
4. **IMPORTANT**: Set **Root Directory** to: `mini-services/tracking-service`
5. Click **"Deploy Now"**

### Step 3.2: Configure WebSocket Service

1. After deployment starts, click on the service
2. Go to **Settings** tab
3. Add these environment variables:

| Variable | Value |
|----------|-------|
| `NODE_ENV` | `production` |
| `PORT` | `3003` |
| `ALLOWED_ORIGINS` | `https://your-app.vercel.app` (update later) |

4. Go to **Networking** tab
5. Note the **Public URL** (e.g., `https://tracking-service-production.up.railway.app`)
6. **Save this URL** - this is your `NEXT_PUBLIC_WEBSOCKET_URL`

### Step 3.3: Set Up Keep-Alive for WebSocket

Railway free tier services sleep after 30 minutes. To keep it active:

1. Use [cron-job.org](https://cron-job.org) (free)
2. Create an account
3. Click **"Create cron job"**
4. Configure:
   - **Title**: `Keep WebSocket Service Alive`
   - **URL**: `https://your-tracking-service-url.up.railway.app/health`
   - **Execution Schedule**: Every 10 minutes
   - **Save**

The health endpoint will return:
```json
{
  "status": "healthy",
  "service": "tracking-service",
  "timestamp": "2025-01-XXTXX:XX:XX.XXXZ",
  "uptime": 123.456,
  "connectedClients": {
    "hq": 0,
    "patrols": 0
  }
}
```

---

## 📝 Phase 4: Deploy Frontend + API Routes to Vercel (10 minutes)

### Step 4.1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 4.2: Login to Vercel

```bash
vercel login
```

Follow the browser authentication steps.

### Step 4.3: Create Environment File

```bash
cd /home/z/my-project

# Create .env.production from template
cp .env.production.example .env.production

# Edit the file
nano .env.production
```

Fill in the values:

```bash
# Replace with your actual Railway URLs
DATABASE_URL=postgresql://user:password@host:port/database
NEXT_PUBLIC_WEBSOCKET_URL=https://your-tracking-service.up.railway.app
NODE_ENV=production
ALLOWED_ORIGINS=https://your-app.vercel.app
```

**Save and exit** (Ctrl+X, then Y, then Enter)

### Step 4.4: Deploy to Vercel

```bash
# Deploy to production
vercel --prod --yes
```

This will:
- Detect Next.js project
- Generate Prisma Client
- Build both frontend and backend
- Deploy to Vercel
- Provide a URL like: `https://military-patrol-system.vercel.app`

**Save this URL** - this is your application's public URL.

### Step 4.5: Configure Environment Variables in Vercel

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add these variables:

| Variable | Value | Environment |
|----------|-------|-------------|
| `DATABASE_URL` | Your Railway PostgreSQL URL | Production |
| `NEXT_PUBLIC_WEBSOCKET_URL` | Your Railway WebSocket URL | Production |
| `NODE_ENV` | `production` | Production |
| `ALLOWED_ORIGINS` | Your Vercel URL | Production |

5. Click **Save**
6. Redeploy:
```bash
vercel --prod
```

### Step 4.6: Update Railway CORS Configuration

1. Go back to Railway WebSocket service
2. Go to **Settings** → **Variables**
3. Update `ALLOWED_ORIGINS` with your Vercel URL:
   ```
   https://your-app.vercel.app
   ```
4. Railway will automatically redeploy the WebSocket service

---

## 📝 Phase 5: Test Deployment (5-10 minutes)

### Step 5.1: Verify All Services

**Frontend (Vercel):**
```bash
# Visit your Vercel URL
# Should see the landing page with background images
curl https://your-app.vercel.app
```

**API Routes (Vercel):**
```bash
# Test HQ endpoint
curl https://your-app.vercel.app/api/hq/by-code/8993

# Test SOS endpoint
curl https://your-app.vercel.app/api/patrol/sos
```

**WebSocket Service (Railway):**
```bash
# Test health endpoint
curl https://your-tracking-service.up.railway.app/health

# Should return JSON with status "healthy"
```

**Database (Railway):**
```bash
# Connect and verify data
psql $DATABASE_URL -c "SELECT name, code FROM HQ;"
psql $DATABASE_URL -c "SELECT name, code FROM Patrol;"
```

### Step 5.2: Test All Features

**1. Authentication:**
- [ ] Open your Vercel URL
- [ ] Login as Patrol: Enter code `1526`, fill registration form
- [ ] Login as HQ: Enter code `8993`
- [ ] Login as Super Admin: Enter code `92481526`, password `admin123`

**2. Patrol Dashboard:**
- [ ] Start patrol session
- [ ] View GPS location on map
- [ ] Trigger SOS alert
- [ ] Test video/audio call (if another user is online)

**3. HQ Dashboard:**
- [ ] View active patrols on map
- [ ] See real-time location updates
- [ ] Receive SOS alerts
- [ ] Call patrol units

**4. Super Admin Dashboard:**
- [ ] Create new HQ
- [ ] Upload HQ logo
- [ ] Manage subscriptions
- [ ] View all HQs

**5. Real-time Features:**
- [ ] Open two browser tabs (one as Patrol, one as HQ)
- [ ] Start patrol in Patrol tab
- [ ] See patrol appear in HQ tab
- [ ] Move patrol (simulate GPS)
- [ ] See location update in HQ tab in real-time
- [ ] Trigger SOS in Patrol tab
- [ ] See SOS alert in HQ tab immediately

---

## 🔧 Troubleshooting

### Issue: WebSocket Connection Fails

**Symptoms**: Map not updating, SOS not received

**Solutions**:
1. Check Railway service is running (green indicator)
2. Verify `NEXT_PUBLIC_WEBSOCKET_URL` in Vercel
3. Check `ALLOWED_ORIGINS` in Railway
4. Test health endpoint: `curl https://your-websocket-url.railway.app/health`
5. Check Railway logs for errors

### Issue: API Routes Return 500 Error

**Symptoms**: Any API call fails

**Solutions**:
1. Check Vercel deployment logs
2. Verify `DATABASE_URL` is correct in Vercel
3. Check database connection:
   ```bash
   psql $DATABASE_URL -c "SELECT 1;"
   ```
4. Verify Prisma client generated successfully

### Issue: Database Connection Error

**Symptoms**: Cannot login/register

**Solutions**:
1. Verify `DATABASE_URL` in Vercel
2. Check PostgreSQL service in Railway
3. Ensure database is running (green)
4. Test connection manually:
   ```bash
   psql $DATABASE_URL -c "SELECT * FROM Patrol;"
   ```

### Issue: Railway Service Sleeps

**Symptoms**: Service stops responding after 30 min

**Solutions**:
1. Verify cron job is set up at cron-job.org
2. Check cron job logs
3. Manually ping health endpoint:
   ```bash
   curl https://your-service.railway.app/health
   ```

### Issue: Build Fails on Vercel

**Symptoms**: Deployment fails with build errors

**Solutions**:
1. Check Vercel build logs
2. Ensure `vercel-build` script exists in package.json
3. Verify all dependencies in package.json
4. Test build locally:
   ```bash
   bun run build
   ```

---

## 📊 Service Status Dashboard

After deployment, fill in your actual URLs:

| Component | Platform | Status | URL | Cost |
|-----------|----------|--------|-----|------|
| Frontend | Vercel | ☐ Running | https://_________.vercel.app | Free |
| API Routes | Vercel | ☐ Running | https://_________.vercel.app/api | Free |
| WebSocket | Railway | ☐ Running | https://_________.up.railway.app | Free |
| Database | Railway | ☐ Running | postgresql://... | Free |

**Check off ☑ when operational.**

---

## 🔒 Security Checklist

Before going live:

- [ ] Change default Super Admin password (`admin123`)
- [ ] Change default access codes (1526, 8993, 92481526)
- [ ] All secrets in environment variables (never in code)
- [ ] HTTPS enabled (automatic on Vercel/Railway)
- [ ] CORS configured properly
- [ ] Private GitHub repository
- [ ] Database backups enabled (Railway auto-backups)
- [ ] Monitor logs for suspicious activity

---

## 💰 Cost Breakdown

| Service | Free Tier Limit | Typical Usage | Monthly Cost |
|---------|----------------|---------------|--------------|
| Vercel (Frontend+API) | 100GB bandwidth | ~5-10GB/month | **$0** |
| Railway (WebSocket) | $5 credit/month | ~$2-3/month | **$0** |
| Railway (PostgreSQL) | 1GB storage | ~500MB | **$0** |
| **Total** | | | **$0/month** |

**Cost remains $0/month** for typical military patrol usage (10-50 active users).

---

## 🎉 Success Criteria

Your deployment is complete when:

- [ ] Frontend loads at your Vercel URL
- [ ] All 15 API routes respond correctly (200 OK)
- [ ] WebSocket connects successfully
- [ ] GPS updates appear in real-time on map
- [ ] SOS alerts broadcast instantly
- [ ] Video/audio calls can be established
- [ ] Patrol registration works
- [ ] HQ management works
- [ ] Subscription management works
- [ ] File uploads (logos) work
- [ ] Database operations work
- [ ] No errors in logs
- [ ] All services show "running" status

---

## 📞 Quick Reference Commands

```bash
# Push updates to GitHub
git add .
git commit -m "Update"
git push origin main

# Redeploy to Vercel
vercel --prod

# Check Railway services
# Go to railway.app/dashboard

# Test health endpoint
curl https://your-websocket-url.railway.app/health

# Test database connection
psql $DATABASE_URL -c "SELECT * FROM Patrol LIMIT 5;"

# View Vercel logs
vercel logs

# View Railway logs
# Go to Railway dashboard → Service → Logs
```

---

## 📝 Environment Variables Summary

**Vercel Environment Variables:**
```
DATABASE_URL=postgresql://user:password@host:port/database
NEXT_PUBLIC_WEBSOCKET_URL=https://your-tracking-service.up.railway.app
NODE_ENV=production
ALLOWED_ORIGINS=https://your-app.vercel.app
```

**Railway WebSocket Service Variables:**
```
NODE_ENV=production
PORT=3003
ALLOWED_ORIGINS=https://your-app.vercel.app
```

**Railway PostgreSQL:**
```
# Auto-configured - no manual setup needed
DATABASE_URL=postgresql://... (from Railway)
```

---

## 🚀 Next Steps

1. **Share Access Codes** with your team:
   - Patrol: 1526
   - HQ: 8993
   - Super Admin: 92481526

2. **Train Your Team**:
   - How to use Patrol Dashboard
   - How to use HQ Dashboard
   - How to trigger SOS
   - How to make video/audio calls

3. **Set Up Monitoring**:
   - Enable Vercel Analytics
   - Monitor Railway service health
   - Check logs regularly

4. **Regular Maintenance**:
   - Update dependencies monthly
   - Review database backups
   - Check subscription expirations
   - Monitor usage

---

**Congratulations!** 🎉

Your Military Patrol Tracking System is now fully deployed with:

✅ Complete Backend API (15 endpoints)
✅ Real-time WebSocket Service
✅ PostgreSQL Database (all models)
✅ File Upload (HQ logos)
✅ SSL Certificates (automatic)
✅ Auto-scaling (automatic)
✅ 100% Free (Vercel + Railway)
✅ Production Ready

---

**Last Updated**: 2025
**Version**: 1.0 - Vercel + Railway Deployment
**Status**: ✅ Ready to Deploy

---

*Follow this guide step-by-step and your system will be live in 30-45 minutes!*
