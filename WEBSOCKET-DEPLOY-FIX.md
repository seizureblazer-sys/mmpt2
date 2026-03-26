# 🔧 Railway WebSocket Service Deployment Fix

## Problem
Railway was trying to build the entire Next.js project instead of just the WebSocket service.

## Solution: Use Dockerfile

### Step 1: Push Changes to GitHub

Run these commands in your terminal:

```bash
cd /home/z/my-project

# Commit the Dockerfile
git add mini-services/tracking-service/Dockerfile
git commit -m "Add Dockerfile for WebSocket service"

# Push to GitHub (you'll need to authenticate)
git push origin main
```

### Step 2: Delete Current Railway WebSocket Service

1. Go to Railway Dashboard
2. Click on the WebSocket service that failed
3. Go to **"Settings"** tab
4. Scroll to **"Danger Zone"**
5. Click **"Delete Service"**
6. Type the service name to confirm
7. Click **"Delete"**

### Step 3: Create New WebSocket Service with Dockerfile

1. In Railway dashboard, click **"New Project"** → **"Deploy from GitHub repo"**
2. Select `military-patrol-tracking-system`
3. Set **Root Directory**: `mini-services/tracking-service`
4. Click **"Deploy Now"**

Railway will automatically detect the Dockerfile and use it for deployment.

### Step 4: Configure Environment Variables

After deployment succeeds:

1. Click on the WebSocket service
2. Go to **"Settings"** → **"Variables"**
3. Add these variables:

| Name | Value |
|------|-------|
| `NODE_ENV` | `production` |
| `PORT` | `3003` |

### Step 5: Get WebSocket URL

1. Go to **"Networking"** tab
2. Copy the **Public URL**

It should look like:
```
https://tracking-service-xxxxx.up.railway.app
```

### Step 6: Test Health Check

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

### Step 7: Paste WebSocket URL Here

Once you get the WebSocket URL working, **paste it in your next message**, and we'll continue with Vercel deployment!

---

## Why This Works

The Dockerfile tells Railway:
1. Use Bun runtime
2. Only install dependencies from `mini-services/tracking-service/package.json`
3. Only copy files from `mini-services/tracking-service/`
4. Run `bun index.ts` to start the service

This prevents Railway from trying to build the entire Next.js project.
