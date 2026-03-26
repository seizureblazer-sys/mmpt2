# 🚀 DEPLOY NOW - Action Steps
## Follow These Exact Steps to Deploy Your System

---

## ✅ STEP 1: Push Code to GitHub (5 minutes)

Run these commands in your terminal:

```bash
cd /home/z/my-project

# Push to GitHub (will ask for GitHub username and personal access token)
git push -u origin main
```

**If you get an authentication error:**

### Option A: Use Personal Access Token (Recommended)

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name (e.g., "Deployment Token")
4. Select scopes: check **"repo"**
5. Click **"Generate token"**
6. **Copy the token** (you won't see it again!)

Then push with token:
```bash
git push -u origin main
# When prompted for password, paste your personal access token
```

### Option B: Use SSH (if you have SSH keys set up)

```bash
# Change remote URL to SSH
git remote set-url origin git@github.com:endoradream-glitch/military-patrol-tracking-system.git

# Push
git push -u origin main
```

**✅ Success Indicator:** You see "Branch 'main' set up to track remote branch 'main' from origin'."

---

## 🚂 STEP 2: Deploy PostgreSQL Database to Railway (10 minutes)

### 2.1 Create Railway Account

1. Go to **[railway.app](https://railway.app)**
2. Click **"Start a new project"**
3. Click **"Continue with GitHub"**
4. Authorize Railway to access your GitHub

### 2.2 Create PostgreSQL Database

1. In Railway dashboard, click **"New Project"**
2. Click **"Provision PostgreSQL"**
3. Wait for it to be ready (green checkmark)
4. Click on the PostgreSQL service

### 2.3 Get DATABASE_URL

1. Go to **"Variables"** tab
2. Find **`DATABASE_URL`**
3. Click the copy icon
4. **Save this URL** - you'll need it!

It looks like:
```
postgresql://postgres:randompassword@containers-us-west-1.railway.app:5432/railway
```

### 2.4 Push Database Schema

**In your terminal:**

```bash
cd /home/z/my-project

# Set DATABASE_URL (replace with your actual Railway URL)
export DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@containers-us-west-1.railway.app:5432/railway"

# Generate Prisma Client
bunx prisma generate

# Push schema to Railway database
bunx prisma db push
```

**Expected output:**
```
✔ Enter Prisma Migrate...
Your database is now in sync with your schema.
```

### 2.5 Seed Initial Data

```bash
# Seed the database
export DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@containers-us-west-1.railway.app:5432/railway"
bun run db:seed
```

**Expected output:**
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

---

## 🚂 STEP 3: Deploy WebSocket Service to Railway (10 minutes)

### 3.1 Create New Project for WebSocket

1. Go to [railway.app](https://railway.app) dashboard
2. Click **"New Project"**
3. Click **"Deploy from GitHub repo"**
4. Find and select **`military-patrol-tracking-system`**
5. Click **"Import"**

### 3.2 Configure Root Directory

1. After clicking "Import", find **"Root Directory"** field
2. Type: `mini-services/tracking-service`
3. This is IMPORTANT - tells Railway to only deploy the WebSocket service

### 3.3 Deploy

1. Click **"Deploy Now"**
2. Wait for deployment (30-60 seconds)
3. Look for green checkmark

### 3.4 Get WebSocket URL

1. Click on the WebSocket service
2. Go to **"Networking"** tab
3. Copy the **Public URL**

It looks like:
```
https://tracking-service-abc123.up.railway.app
```

**Save this URL!**

### 3.5 Add Environment Variables

1. In WebSocket service, go to **"Settings"** → **"Variables"**
2. Click **"New Variable"**

Add these 3 variables:

**Variable 1:**
- Name: `NODE_ENV`
- Value: `production`
- Click Save

**Variable 2:**
- Name: `PORT`
- Value: `3003`
- Click Save

**Variable 3:**
- Name: `ALLOWED_ORIGINS`
- Value: `https://your-app.vercel.app`
- Note: You'll update this after Vercel deployment
- Click Save

### 3.6 Test WebSocket Service

```bash
# Test health endpoint
curl https://YOUR_WEBSOCKET_URL.up.railway.app/health
```

**Expected response:**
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

## ▲ STEP 4: Deploy to Vercel (10 minutes)

### 4.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 4.2 Login to Vercel

```bash
vercel login
```

Follow the browser authentication.

### 4.3 Deploy to Production

```bash
cd /home/z/my-project
vercel --prod --yes
```

**You'll see:**
```
🔍  Inspect: https://vercel.com/endoradream-glitch/military-patrol-system/XXXXX
🔍  Preview: https://military-patrol-system-XXXXX.vercel.app
📦  Build logs...

✅ Production: https://military-patrol-system.vercel.app [2m]
```

**✅ SAVE THIS URL!** This is your application's public URL!

Example: `https://military-patrol-system.vercel.app`

---

## ⚙️ STEP 5: Configure Vercel Environment Variables (CRITICAL!)

This is the MOST IMPORTANT step - don't skip it!

### 5.1 Go to Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your project
3. Go to **"Settings"** → **"Environment Variables"**

### 5.2 Add These 4 Variables

Click **"Add New"** for each one:

**Variable 1: DATABASE_URL**
- Name: `DATABASE_URL`
- Value: `postgresql://...` (paste your Railway DATABASE_URL from STEP 2)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

**Variable 2: NEXT_PUBLIC_WEBSOCKET_URL**
- Name: `NEXT_PUBLIC_WEBSOCKET_URL`
- Value: `https://...railway.app` (paste your Railway WebSocket URL from STEP 3)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

**Variable 3: NODE_ENV**
- Name: `NODE_ENV`
- Value: `production`
- Environments: Select **Production** only
- Click **"Add"**

**Variable 4: ALLOWED_ORIGINS**
- Name: `ALLOWED_ORIGINS`
- Value: `https://your-app.vercel.app` (your Vercel URL from STEP 4)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

### 5.3 Redeploy (IMPORTANT!)

Vercel does NOT auto-redeploy when you add variables!

**Via CLI:**
```bash
vercel --prod
```

**Or via Dashboard:**
1. Go to **"Deployments"** tab
2. Find latest deployment
3. Click three dots (...)
4. Click **"Redeploy"**

---

## 🔧 STEP 6: Update Railway CORS (2 minutes)

### 6.1 Go to Railway WebSocket Service

1. Go to [railway.app](https://railway.app) dashboard
2. Click on your WebSocket service
3. Go to **"Settings"** → **"Variables"**

### 6.2 Update ALLOWED_ORIGINS

1. Find `ALLOWED_ORIGINS` variable
2. Edit the value to: `https://your-app.vercel.app`
3. Replace with your actual Vercel URL
4. Click **"Save"**

Railway will automatically redeploy.

---

## ⏰ STEP 7: Set Up WebSocket Keep-Alive (3 minutes)

Railway free tier sleeps after 30 minutes. Keep it awake!

### 7.1 Create Cron Job Account

1. Go to [cron-job.org](https://cron-job.org)
2. Click **"Register"**
3. Fill in email and password
4. Verify your email
5. Login

### 7.2 Create Cron Job

1. Click **"Create cron job"** (left sidebar)
2. Fill in:

**Title:**
```
Keep WebSocket Service Alive
```

**URL:**
```
https://YOUR_WEBSOCKET_URL.up.railway.app/health
```
(Replace with your actual Railway WebSocket URL)

**Execution:**
- Select: **"Every 10 minutes"**

**Save output?**
- Check: **"Yes"** (optional)

**Send email on error?**
- Check: **"Yes"** (optional)

3. Click **"Create"**

---

## ✅ STEP 8: Test Your Deployment (5 minutes)

### Test 1: Frontend Loads

Open your browser and go to:
```
https://your-app.vercel.app
```

**Expected:** Landing page appears with background image

### Test 2: API Routes Work

```bash
curl https://your-app.vercel.app/api/hq/by-code/8993
```

**Expected:** Returns JSON with HQ data

### Test 3: WebSocket Health Check

```bash
curl https://your-websocket-url.railway.app/health
```

**Expected:**
```json
{"status":"healthy","service":"tracking-service",...}
```

### Test 4: Full User Flow

1. Open your Vercel URL
2. Enter code `8993` (HQ)
3. Click "Access System"
4. **Expected:** HQ Dashboard opens

---

## 🎉 SUCCESS! Your App is Live!

### What You Have Now:

✅ **Frontend** running on Vercel (public URL)
✅ **API Routes** running on Vercel
✅ **PostgreSQL Database** running on Railway
✅ **WebSocket Service** running on Railway
✅ **Real-time features** operational
✅ **100% Free** deployment

### Share Your App:

Give users this URL:
```
https://your-app.vercel.app
```

### Access Codes:

| Role | Code | Password |
|------|------|----------|
| Patrol | 1526 | - |
| HQ | 8993 | - |
| Super Admin | 92481526 | admin123 |

---

## 📊 Service URLs Summary

Save these for future reference:

```
Vercel:
├─ Frontend: https://your-app.vercel.app
├─ API: https://your-app.vercel.app/api
└─ Dashboard: https://vercel.com/dashboard

Railway:
├─ PostgreSQL: postgresql://... (DATABASE_URL)
├─ WebSocket: https://...railway.app
└─ Dashboard: https://railway.app
```

---

## 🆘 Troubleshooting

### Issue: Build fails

**Fix:** Check Vercel build logs for the specific error

### Issue: WebSocket not connecting

**Fix:**
1. Check NEXT_PUBLIC_WEBSOCKET_URL in Vercel
2. Check ALLOWED_ORIGINS in both Vercel and Railway
3. Test health endpoint: `curl https://...railway.app/health`

### Issue: Database connection error

**Fix:**
1. Verify DATABASE_URL in Vercel
2. Check Railway PostgreSQL is running (green)
3. Test: `psql $DATABASE_URL -c "SELECT 1;"`

---

**Follow these steps exactly and your Military Patrol Tracking System will be live in about 45 minutes! 🚀**
