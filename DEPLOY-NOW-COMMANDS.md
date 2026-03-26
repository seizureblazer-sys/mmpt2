# 🚀 DEPLOY NOW - Step-by-Step Commands

## Your GitHub Repository
https://github.com/endoradream-glitch/military-patrol-tracking-system.git

---

## STEP 1: Push Code to GitHub (YOU do this in your terminal)

Since I cannot authenticate with GitHub from here, you need to run these commands in your local terminal:

```bash
cd /home/z/my-project

# Add the remote (if not already added)
git remote add origin https://github.com/endoradream-glitch/military-patrol-tracking-system.git

# Push to GitHub (you'll be prompted for GitHub username and password/token)
git push -u origin main
```

**Note:** If prompted for a password, use your **GitHub Personal Access Token** (not your account password). Create one at:
https://github.com/settings/tokens → Generate new token → Select "repo" scope → Copy the token

After successful push, you should see:
```
Enumerating objects: XXX, done.
...
To https://github.com/endoradream-glitch/military-patrol-tracking-system.git
 * [new branch]      main -> main
```

**✅ Confirm you see this before proceeding!**

---

## STEP 2: Deploy PostgreSQL Database to Railway

### 2.1 Create Railway Account
1. Go to **[railway.app](https://railway.app)**
2. Click **"Start a new project"**
3. Sign up with **GitHub** (recommended)
4. Verify your email

### 2.2 Provision PostgreSQL
1. In Railway dashboard, click **"New Project"**
2. Click **"Provision PostgreSQL"**
3. Wait for it to be ready (green checkmark)
4. Click on the PostgreSQL service

### 2.3 Get DATABASE_URL
1. Go to **"Variables"** tab
2. Copy the `DATABASE_URL` value
3. **SAVE THIS URL** - you'll need it!

Example format:
```
postgresql://postgres:randomstring@containers-us-west-1.railway.app:5432/railway
```

### 2.4 Push Schema to Railway Database

In your terminal:
```bash
cd /home/z/my-project

# Set DATABASE_URL (replace with your actual URL from Railway)
export DATABASE_URL="postgresql://user:password@host:port/database"

# Generate Prisma Client
bunx prisma generate

# Push schema to database
bunx prisma db push
```

You should see:
```
✔ Enter Prisma Migrate...
Your database is now in sync with your schema.
```

### 2.5 Seed Initial Data

```bash
# Seed the database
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

**✅ Confirm you see this before proceeding!**

---

## STEP 3: Deploy WebSocket Service to Railway

### 3.1 Create New Railway Project
1. Go to Railway dashboard
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select `military-patrol-tracking-system`
4. Click **"Import"**

### 3.2 Configure Root Directory
1. Find **"Root Directory"** field
2. Type: `mini-services/tracking-service`
3. Click **"Deploy Now"**
4. Wait for deployment (green checkmark)

### 3.3 Get WebSocket URL
1. Click on the WebSocket service
2. Go to **"Networking"** tab
3. Copy the **Public URL**

Example:
```
https://tracking-service-abc123.up.railway.app
```

**SAVE THIS URL!**

### 3.4 Add Environment Variables
1. Go to **"Settings"** → **"Variables"**
2. Add these variables:

| Name | Value |
|------|-------|
| `NODE_ENV` | `production` |
| `PORT` | `3003` |

Click **"Save"** after each.

### 3.5 Test WebSocket Health
In your terminal:
```bash
curl https://your-websocket-url.up.railway.app/health
```

Expected response:
```json
{
  "status": "healthy",
  "service": "tracking-service",
  "timestamp": "...",
  "uptime": 123.456,
  "connectedClients": {
    "hq": 0,
    "patrols": 0
  }
}
```

**✅ Confirm you get this response!**

---

## STEP 4: Deploy to Vercel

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
vercel --prod --yes
```

You'll see:
```
🔍  Inspect: https://vercel.com/endoradream-glitch/military-patrol-tracking-system/XXXXX
✅ Production: https://military-patrol-tracking-system.vercel.app
```

**SAVE THIS URL** - this is your application's public URL!

---

## STEP 5: Configure Vercel Environment Variables (CRITICAL!)

### 5.1 Go to Vercel Dashboard
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on `military-patrol-tracking-system`
3. Go to **Settings** → **Environment Variables**

### 5.2 Add These 4 Variables

Click **"Add New"** and add each one:

**Variable 1: DATABASE_URL**
- Name: `DATABASE_URL`
- Value: (Paste your Railway DATABASE_URL from STEP 2.3)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

**Variable 2: NEXT_PUBLIC_WEBSOCKET_URL**
- Name: `NEXT_PUBLIC_WEBSOCKET_URL`
- Value: (Paste your Railway WebSocket URL from STEP 3.3)
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

**Variable 3: NODE_ENV**
- Name: `NODE_ENV`
- Value: `production`
- Environments: Select **Production only**
- Click **"Add"**

**Variable 4: ALLOWED_ORIGINS**
- Name: `ALLOWED_ORIGINS`
- Value: (Your Vercel URL from STEP 4.3)
- Example: `https://military-patrol-tracking-system.vercel.app`
- Environments: Select **ALL** (Production, Preview, Development)
- Click **"Add"**

### 5.3 Redeploy
After adding all variables:
1. Go to **"Deployments"** tab
2. Click three dots (...) on latest deployment
3. Click **"Redeploy"**

**✅ Wait for successful deployment!**

---

## STEP 6: Update Railway CORS

### 6.1 Go to Railway WebSocket Service
1. Railway Dashboard → WebSocket service
2. Go to **Settings** → **Variables**

### 6.2 Add ALLOWED_ORIGINS
- Name: `ALLOWED_ORIGINS`
- Value: `https://military-patrol-tracking-system.vercel.app` (your Vercel URL)
- Click **"Save"**

Railway will automatically redeploy.

---

## STEP 7: Set Up Keep-Alive for WebSocket

### 7.1 Create Cron-Job Account
1. Go to **[cron-job.org](https://cron-job.org)**
2. Register (free)
3. Verify email
4. Login

### 7.2 Create Cron Job
1. Click **"Create cron job"**
2. Fill in:
   - **Title**: `Keep WebSocket Alive`
   - **URL**: `https://your-websocket-url.up.railway.app/health`
   - **Execution**: Every 10 minutes
3. Click **"Create"**

---

## STEP 8: Test Your Deployment

### 8.1 Test Frontend
```bash
curl https://military-patrol-tracking-system.vercel.app
```
Should return HTML page.

### 8.2 Test API
```bash
curl https://military-patrol-tracking-system.vercel.app/api/hq/by-code/8993
```
Should return JSON with HQ data.

### 8.3 Test WebSocket
```bash
curl https://your-websocket-url.up.railway.app/health
```
Should return JSON with "status": "healthy".

### 8.4 Test Database
```bash
psql $DATABASE_URL -c "SELECT name, code FROM HQ;"
```
Should show "HQ Command Center | 8993".

---

## ✅ Success Criteria

Your deployment is successful when:

- [ ] Frontend loads at https://military-patrol-tracking-system.vercel.app
- [ ] API routes respond correctly
- [ ] WebSocket health check returns "healthy"
- [ ] Database contains seeded data
- [ ] You can login with code 8993
- [ ] HQ Dashboard opens

---

## 🔑 Access Credentials

| Role | Code | Password |
|------|------|----------|
| Patrol | 1526 | - |
| HQ | 8993 | - |
| Super Admin | 92481526 | admin123 |

---

## 🎉 Congratulations!

Your Military Patrol Tracking System is now:
- ✅ Deployed to Vercel (Frontend + API)
- ✅ Database running on Railway
- ✅ WebSocket service running on Railway
- ✅ 100% Free (Vercel + Railway)
- ✅ Accessible to anyone with the URL!

**Share your Vercel URL with your team!**

---

## 📞 Need Help?

- Railway issues: Check CONFIGURE-RAILWAY.md
- Vercel issues: Check CONFIGURE-VERCEL.md
- Quick fixes: Check QUICK-FIX.md

---

**Good luck with your deployment! 🚀**
