# 🚀 DEPLOY NOW - Action Steps
## Military Patrol Tracking System

Your GitHub repository is ready! Now follow these exact steps to deploy.

---

## ✅ STEP 1: Push Code to GitHub (You do this)

Since we're in a restricted environment, you need to push the code from your local machine.

### Option A: If you have the code locally

Open your terminal/command prompt and run:

```bash
# Navigate to your project directory
cd /path/to/your/military-patrol-tracking-system

# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Production ready - Military Patrol Tracking System"

# Add remote (replace with your username if needed)
git remote add origin https://github.com/endoradream-glitch/military-patrol-tracking-system.git

# Push to GitHub (you'll be prompted for GitHub username and password/token)
git push -u origin main
```

**If asked for password:**
- GitHub now requires a Personal Access Token (not your password)
- Create one at: https://github.com/settings/tokens
- Generate new token → Select "repo" scope → Copy token
- Use token as password when prompted

### Option B: If you DON'T have the code locally

The code is already in this environment. You can:
1. Download the files from this environment
2. Upload them to your local machine
3. Push to GitHub

Or, simply create the repository on GitHub and we can deploy directly from there (Vercel and Railway can connect to any public repo, or you can make it private and authenticate).

---

## ✅ STEP 2: Deploy Database to Railway (You do this)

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
3. Click copy icon
4. **SAVE THIS URL** - you'll need it!

**It looks like:**
```
postgresql://postgres:randomstring@containers-us-west-1.railway.app:5432/railway
```

### 2.4 Push Schema to Database

**On your local machine** (where you have the code):

```bash
# Set DATABASE_URL (replace with your actual URL)
export DATABASE_URL="postgresql://user:password@host:port/database"

# Generate Prisma Client
bunx prisma generate

# Push schema
bunx prisma db push

# You should see:
# ✔ Enter Prisma Migrate...
# Your database is now in sync with your schema.
```

### 2.5 Seed Initial Data

```bash
# Seed the database
export DATABASE_URL="your-railway-database-url"
bun run db:seed

# You should see:
# 🌱 Starting database seed...
# ✅ HQ created: HQ Command Center
# ✅ Camp created: Base Camp Alpha
# ✅ Patrol created: Patrol Unit Alpha
# ✅ Subscription plans created
# ✅ Super Admin created: superadmin
# 🎉 Seeding complete!
```

---

## ✅ STEP 3: Deploy WebSocket Service to Railway

### 3.1 Create New Railway Project

1. Go to Railway dashboard
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select **`military-patrol-tracking-system`**
4. Click **"Import"**

### 3.2 Configure Root Directory

**IMPORTANT:** Set **Root Directory** to:
```
mini-services/tracking-service
```

This tells Railway to only deploy the WebSocket service.

### 3.3 Deploy

Click **"Deploy Now"** and wait for it to complete (green checkmark).

### 3.4 Get WebSocket URL

1. Click on the WebSocket service
2. Go to **"Networking"** tab
3. Copy the **Public URL**
4. **SAVE THIS URL** - you'll need it!

**It looks like:**
```
https://tracking-service-xxxxx.up.railway.app
```

### 3.5 Add Environment Variables

1. In WebSocket service, go to **"Settings"** → **"Variables"**
2. Add these:

**Variable 1:**
- Name: `NODE_ENV`
- Value: `production`

**Variable 2:**
- Name: `PORT`
- Value: `3003`

**Variable 3:**
- Name: `ALLOWED_ORIGINS`
- Value: `https://your-app.vercel.app`
- (We'll update this after Vercel deployment)

3. Click **"Save"** for each

### 3.6 Test Health Check

```bash
# Test in your browser or terminal
curl https://your-websocket-url.up.railway.app/health

# Expected response:
# {"status":"healthy","service":"tracking-service","timestamp":"...","uptime":123.456,"connectedClients":{"hq":0,"patrols":0}}
```

---

## ✅ STEP 4: Deploy to Vercel

### 4.1 Create Vercel Account

1. Go to **[vercel.com](https://vercel.com)**
2. Click **"Sign Up"**
3. Click **"Continue with GitHub"**
4. Authorize Vercel

### 4.2 Deploy Your Project

1. Go to Vercel dashboard
2. Click **"Add New..."** → **"Project"**
3. Find **`military-patrol-tracking-system`**
4. Click **"Import"**
5. Click **"Deploy"**

Wait for deployment to complete (1-3 minutes).

### 4.3 Get Your Vercel URL

After deployment, you'll see:
```
🎉 Deployed!
Production: https://military-patrol-tracking-system.vercel.app
```

**Copy this URL** - this is your app's public URL!

---

## ✅ STEP 5: Configure Vercel Environment Variables (CRITICAL!)

This is the most important step - don't skip it!

### 5.1 Go to Environment Variables

1. In Vercel, click on your project
2. Go to **"Settings"** → **"Environment Variables"**

### 5.2 Add These 4 Variables

Click **"Add New"** and add each one:

**Variable 1: DATABASE_URL**
- Name: `DATABASE_URL`
- Value: `postgresql://...` (paste your Railway DATABASE_URL from Step 2.3)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

**Variable 2: NEXT_PUBLIC_WEBSOCKET_URL**
- Name: `NEXT_PUBLIC_WEBSOCKET_URL`
- Value: `https://...railway.app` (paste your Railway WebSocket URL from Step 3.4)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

**Variable 3: NODE_ENV**
- Name: `NODE_ENV`
- Value: `production`
- Environments: Select **Production** only
- Click **"Add"**

**Variable 4: ALLOWED_ORIGINS**
- Name: `ALLOWED_ORIGINS`
- Value: `https://military-patrol-tracking-system.vercel.app` (your Vercel URL)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

### 5.3 Redeploy

**IMPORTANT:** Vercel does NOT auto-redeploy when you add environment variables!

1. Go to **"Deployments"** tab
2. Find the latest deployment
3. Click the three dots (...) menu
4. Click **"Redeploy"**

---

## ✅ STEP 6: Update Railway CORS

1. Go back to Railway WebSocket service
2. Go to **"Settings"** → **"Variables"**
3. Find `ALLOWED_ORIGINS`
4. Update the value to: `https://military-patrol-tracking-system.vercel.app`
5. Click **"Save"**

Railway will automatically redeploy.

---

## ✅ STEP 7: Set Up Keep-Alive for WebSocket

Railway free tier services sleep after 30 minutes. Keep it awake:

1. Go to **[cron-job.org](https://cron-job.org)**
2. Create free account
3. Click **"Create cron job"**
4. Configure:
   - **Title:** `Keep WebSocket Alive`
   - **URL:** `https://your-websocket-url.up.railway.app/health`
   - **Execution:** Every 10 minutes
5. Click **"Create"**

---

## ✅ STEP 8: Test Your Deployment

### Test 1: Frontend

Open your browser and go to:
```
https://military-patrol-tracking-system.vercel.app
```

**Expected:** Landing page appears with background image

### Test 2: API Routes

```bash
curl https://military-patrol-tracking-system.vercel.app/api/hq/by-code/8993
```

**Expected:** Returns JSON with HQ data

### Test 3: WebSocket Health

```bash
curl https://your-websocket-url.up.railway.app/health
```

**Expected:** Returns `{"status":"healthy",...}`

### Test 4: Database Connection

```bash
psql $DATABASE_URL -c "SELECT name, code FROM HQ;"
```

**Expected:** Shows "HQ Command Center | 8993"

### Test 5: Full User Flow

1. Open your Vercel URL
2. Enter code `8993`
3. Click "Access System"
4. **Expected:** HQ Dashboard opens

---

## 🎉 YOU'RE LIVE!

Your Military Patrol Tracking System is now deployed and accessible at:

**Frontend:** `https://military-patrol-tracking-system.vercel.app`

**Access Codes:**
- Patrol: `1526`
- HQ: `8993`
- Super Admin: `92481526` / Password: `admin123`

---

## 📊 Deployment Summary

| Service | Platform | URL | Status |
|---------|----------|-----|--------|
| Frontend | Vercel | https://military-patrol-tracking-system.vercel.app | ☐ Deployed |
| API Routes | Vercel | https://military-patrol-tracking-system.vercel.app/api | ☐ Deployed |
| WebSocket | Railway | https://your-websocket-url.up.railway.app | ☐ Running |
| Database | Railway | postgresql://... | ☐ Running |

---

## 🔧 If Something Goes Wrong

### Issue: Build fails in Vercel
- Check: Are all 4 environment variables added?
- Check: Did you redeploy after adding variables?
- Check: Is DATABASE_URL correct?

### Issue: WebSocket not connecting
- Check: Is NEXT_PUBLIC_WEBSOCKET_URL set in Vercel?
- Check: Is ALLOWED_ORIGINS correct in both Railway and Vercel?
- Check: Is Railway WebSocket service running (green)?

### Issue: Database connection error
- Check: Is DATABASE_URL correct in Vercel?
- Check: Is Railway PostgreSQL running (green)?
- Check: Did you run `bunx prisma db push`?

---

## 💰 Cost

**Total Monthly Cost: $0**

- Vercel: Free (within 100GB bandwidth)
- Railway: Free (within $5 monthly credit)

---

**Follow these steps exactly and your system will be live! 🚀**

Need help? Refer to:
- `SIMPLE-DEPLOY-GUIDE.md` - More detailed explanations
- `CONFIGURE-RAILWAY.md` - Railway configuration details
- `CONFIGURE-VERCEL.md` - Vercel configuration details
