# 🚂 How to Configure Railway
## Complete Step-by-Step Guide

---

## 📋 Table of Contents
1. [Create Railway Account](#create-railway-account)
2. [Configure PostgreSQL Database](#configure-postgresql-database)
3. [Configure WebSocket Service](#configure-websocket-service)
4. [Set Up Keep-Alive](#set-up-keep-alive)
5. [Common Railway Tasks](#common-railway-tasks)

---

## 1. Create Railway Account

### Step 1.1: Sign Up
1. Go to **[railway.app](https://railway.app)**
2. Click **"Start a new project"** button (top right)
3. Choose **"Continue with GitHub"** (recommended)
   - This allows easy deployment from your GitHub repository
4. Authorize Railway to access your GitHub account
5. Verify your email address if prompted

### Step 1.2: Understand Your Dashboard
After logging in, you'll see:
- **Projects** - Your Railway projects
- **New Project** button - To create new services
- **$5.00 Credit** - Your monthly free credit
- **Settings** - Account settings

---

## 2. Configure PostgreSQL Database

### Step 2.1: Create PostgreSQL Service

1. In Railway dashboard, click **"New Project"** button
2. You'll see options:
   - **Deploy from GitHub repo**
   - **Provision PostgreSQL**
   - **Provision MySQL**
   - And more...

3. Click **"Provision PostgreSQL"**

4. Railway will:
   - Create a new project
   - Add a PostgreSQL service
   - Generate a database name
   - Set up connection details

5. Wait for the service to be ready (usually 10-30 seconds)
   - Look for **green checkmark** or "Running" status
   - The service name will be something like `postgres-xxxx`

### Step 2.2: Get Database Connection URL

1. Click on the **PostgreSQL service** in your project
2. You'll see tabs at the top:
   - **Metrics** - CPU, memory usage
   - **Logs** - Service logs
   - **Variables** - Environment variables
   - **Settings** - Service configuration

3. Click on the **"Variables"** tab

4. Find the variable named **`DATABASE_URL`**
   - It looks like:
     ```
     postgresql://postgres:randompassword@containers-us-west-1.railway.app:5432/railway
     ```

5. Click the **copy icon** next to DATABASE_URL
6. **Save this URL** - you'll need it for:
   - Vercel environment variables
   - Local database connection
   - Prisma configuration

### Step 2.3: Push Database Schema

**On your local machine:**

```bash
cd /home/z/my-project

# Set DATABASE_URL temporarily
export DATABASE_URL="paste-your-railway-database-url-here"

# Example:
# export DATABASE_URL="postgresql://postgres:abc123@containers-us-west-1.railway.app:5432/railway"

# Generate Prisma Client for PostgreSQL
bunx prisma generate

# Push schema to Railway database
bunx prisma db push

# You should see:
# ✔ Enter Prisma Migrate...
# Your database is now in sync with your schema.
```

### Step 2.4: Seed Initial Data

```bash
# Seed the database with initial data
export DATABASE_URL="paste-your-railway-database-url-here"
bun run db:seed

# You should see:
# 🌱 Starting database seed...
# ✅ HQ created: HQ Command Center
# ✅ Camp created: Base Camp Alpha
# ✅ Patrol created: Patrol Unit Alpha
# ✅ Subscription plans created
# ✅ Super Admin created: superadmin
#    Default password: admin123
#    ⚠️  Remember to change this in production!
# 🎉 Seeding complete!
```

### Step 2.5: Verify Database

```bash
# Connect to Railway database
psql $DATABASE_URL

# You'll see:
# psql (14.x)
# Type "help" for help.

# Run a query
railway=# \dt

# You should see all tables:
#              List of relations
#  Schema |     Name      | Type  |  Owner
# --------+---------------+-------+----------
#  public | Camp          | table | postgres
#  public | HQ            | table | postgres
#  public | LocationHistory | table | postgres
#  public | Patrol        | table | postgres
#  public | PatrolSession | table | postgres
#  public | SOSAlert      | table | postgres
#  public | Subscription  | table | postgres
#  public | SubscriptionPlan | table | postgres
#  public | SuperAdmin    | table | postgres
#  public | BufferedLocation | table | postgres
# (10 rows)

# Exit
railway=# \q
```

---

## 3. Configure WebSocket Service

### Step 3.1: Create New Project for WebSocket

**Important:** We need a SEPARATE project for the WebSocket service.

1. In Railway dashboard, click **"New Project"**
2. Click **"Deploy from GitHub repo"**
3. You'll see your GitHub repositories
4. Find and select **`military-patrol-tracking-system`**
5. Click **"Import"**

### Step 3.2: Configure Root Directory

1. After clicking "Import", you'll see configuration options
2. Find **"Root Directory"** field
3. Type or select: `mini-services/tracking-service`
4. This tells Railway to only deploy the WebSocket service, not the entire app

**Why this matters:**
- The WebSocket service has its own `package.json`
- It needs to run as a separate service on port 3003
- It shouldn't include the Next.js frontend

### Step 3.3: Deploy the Service

1. Click **"Deploy Now"** button
2. Railway will:
   - Clone your GitHub repository
   - Navigate to `mini-services/tracking-service`
   - Install dependencies
   - Start the service
   - Assign a public URL

3. Wait for deployment (usually 30-60 seconds)
4. Look for **green checkmark** indicating success

### Step 3.4: Get WebSocket Service URL

1. Click on the **WebSocket service** in your project
2. Go to **"Networking"** tab
3. You'll see:
   - **Public URL**: `https://your-service-name.up.railway.app`
   - **Port**: `3003` (or auto-assigned)

4. Copy the **Public URL**
   - Example: `https://tracking-service-production-abc123.up.railway.app`
   - **Save this URL** - this is your `NEXT_PUBLIC_WEBSOCKET_URL`

### Step 3.5: Add Environment Variables

1. In the WebSocket service, go to **"Settings"** tab
2. Find **"Environment Variables"** section
3. Click **"New Variable"**
4. Add these variables:

**Variable 1: NODE_ENV**
- **Name:** `NODE_ENV`
- **Value:** `production`
- Click **"Save"**

**Variable 2: PORT**
- **Name:** `PORT`
- **Value:** `3003`
- Click **"Save"**

**Variable 3: ALLOWED_ORIGINS**
- **Name:** `ALLOWED_ORIGINS`
- **Value:** `https://your-app.vercel.app`
- **Note:** Replace with your actual Vercel URL (you'll get this after Vercel deployment)
- Click **"Save"**

### Step 3.6: Test WebSocket Service

1. After adding variables, Railway will automatically redeploy
2. Wait for the service to be running (green)
3. Test the health check:

```bash
# Test health endpoint
curl https://your-websocket-url.up.railway.app/health

# Expected response:
# {
#   "status": "healthy",
#   "service": "tracking-service",
#   "timestamp": "2025-01-XXTXX:XX:XX.XXXZ",
#   "uptime": 123.456,
#   "connectedClients": {
#     "hq": 0,
#     "patrols": 0
#   }
# }
```

If you see this response, your WebSocket service is working! ✅

---

## 4. Set Up Keep-Alive

Railway's free tier puts services to sleep after 30 minutes of inactivity. We need to keep the WebSocket service awake.

### Step 4.1: Create Cron-Job.org Account

1. Go to **[cron-job.org](https://cron-job.org)**
2. Click **"Register"** (top right)
3. Fill in registration form:
   - Email
   - Password
   - Confirm password
4. Click **"Register"**
5. Verify your email (check your inbox)
6. Login with your credentials

### Step 4.2: Create Cron Job

1. After login, click **"Create cron job"** (left sidebar)
2. Fill in the form:

**Title:**
```
Keep WebSocket Service Alive
```

**URL:**
```
https://your-websocket-url.up.railway.app/health
```
(Replace with your actual Railway WebSocket URL)

**Execution:**
- Select: "Every 10 minutes"

**Save output?**
- Check: "Yes" (optional, for debugging)

**Send email on error?**
- Check: "Yes" (optional, to be notified of issues)

3. Click **"Create"** button

### Step 4.3: Verify Cron Job

1. You'll see your cron job in the list
2. Wait 10 minutes
3. Check the "Executions" tab
4. You should see successful executions with:
   - Status: **200 OK**
   - Response time: ~100-500ms

---

## 5. Common Railway Tasks

### View Service Logs

1. Go to Railway Dashboard
2. Click on your service (PostgreSQL or WebSocket)
3. Click **"Logs"** tab
4. You'll see real-time logs:
   ```
   🚀 Tracking Service starting on port 3003...
   ✅ Tracking Service running on port 3003
   ```

### Restart a Service

1. Click on the service
2. Click **"Settings"** tab
3. Scroll down to **"Danger Zone"**
4. Click **"Restart"** button
5. Confirm the restart

### Check Service Status

1. In your project dashboard, look at the service card
2. Status indicators:
   - 🟢 **Running** - Service is active
   - 🟡 **Starting** - Service is starting up
   - 🔴 **Crashed** - Service has errors
   - ⚪ **Sleeping** - Service is inactive (free tier)

### Monitor Resource Usage

1. Click on a service
2. Click **"Metrics"** tab
3. You'll see:
   - **CPU Usage** - Percentage over time
   - **Memory Usage** - MB/GB over time
   - **Network** - Bandwidth usage

### Delete a Service

⚠️ **Warning:** This cannot be undone!

1. Click on the service
2. Click **"Settings"** tab
3. Scroll to **"Danger Zone"**
4. Click **"Delete Service"**
5. Type the service name to confirm
6. Click **"Delete"**

### Update Service Code

1. Push changes to GitHub:
   ```bash
   git add .
   git commit -m "Update WebSocket service"
   git push origin main
   ```

2. Railway will automatically detect the push and redeploy
3. Or manually redeploy:
   - Click on service
   - Click **"Settings"** tab
   - Click **"Redeploy"** button

---

## 🎯 Quick Reference: Railway URLs

After configuration, you'll have:

| Service | URL | Purpose |
|---------|-----|---------|
| PostgreSQL | `postgresql://...` | DATABASE_URL for Vercel |
| WebSocket | `https://...railway.app` | NEXT_PUBLIC_WEBSOCKET_URL for Vercel |
| Health Check | `https://...railway.app/health` | Keep-alive monitoring |

---

## 🔧 Troubleshooting Railway

### Issue: Service Won't Start

**Symptoms:**
- Service shows "Crashed" status
- Logs show errors

**Solutions:**
1. Check logs for specific error messages
2. Verify package.json has correct scripts
3. Ensure all dependencies are listed
4. Check environment variables are set correctly

### Issue: Database Connection Fails

**Symptoms:**
- Cannot connect to PostgreSQL
- "Connection refused" error

**Solutions:**
1. Verify DATABASE_URL is correct
2. Check PostgreSQL service is running (green)
3. Test connection manually:
   ```bash
   psql $DATABASE_URL -c "SELECT 1;"
   ```

### Issue: Service Keeps Sleeping

**Symptoms:**
- Service works initially, then stops after 30 minutes
- Health check fails

**Solutions:**
1. Verify cron job is active at cron-job.org
2. Check cron job execution logs
3. Ensure health endpoint URL is correct
4. Manually ping health endpoint to wake up service

---

## ✅ Railway Configuration Summary

After completing all steps, you'll have:

✅ **PostgreSQL Database**
- Service running on Railway
- Schema pushed with all tables
- Initial data seeded
- DATABASE_URL copied

✅ **WebSocket Service**
- Service deployed from GitHub
- Running on port 3003
- Environment variables configured
- Health check endpoint working
- Public URL copied

✅ **Keep-Alive**
- Cron job created
- Pings every 10 minutes
- Service stays awake

---

**Next:** Configure Vercel (see CONFIGURE-VERCEL.md)

---

*Railway configuration complete! 🚂*
