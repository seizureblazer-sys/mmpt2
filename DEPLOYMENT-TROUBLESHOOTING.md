# 🔧 Deployment Troubleshooting Guide

## Problem: Deployment Failed

If you're seeing a deployment error, follow these steps to fix it.

---

## ✅ Step 1: Verify Local Build

First, confirm the code builds successfully locally:

```bash
cd /home/z/my-project

# Clean build
rm -rf .next node_modules/.cache
bun run build
```

Expected output:
```
✓ Compiled successfully
✓ Generating static pages
Route (app) compiled successfully
```

If this passes, your code is fine. The issue is likely with configuration.

---

## 🐛 Common Deployment Issues

### Issue 1: DATABASE_URL Not Set

**Symptoms:**
- Build fails with "DATABASE_URL is not set"
- Runtime errors connecting to database

**Solution:**

1. **For Vercel:**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add: `DATABASE_URL` = `postgresql://user:password@host:port/database`
   - Select: Production environment
   - Click Save
   - Redeploy

2. **Get DATABASE_URL from Railway:**
   - Railway Dashboard → PostgreSQL Service → Variables tab
   - Copy the `DATABASE_URL` value
   - Paste into Vercel

---

### Issue 2: Prisma Client Not Generated

**Symptoms:**
- Build fails with "Prisma Client is not generated"
- Runtime error: "PrismaClient is not configured"

**Solution:**

Ensure `vercel-build` script is in `package.json`:

```json
{
  "scripts": {
    "vercel-build": "prisma generate && next build"
  }
}
```

Vercel automatically uses this script during deployment.

---

### Issue 3: WebSocket URL Not Configured

**Symptoms:**
- WebSocket connection fails
- Real-time features not working
- Map not updating

**Solution:**

Add to Vercel Environment Variables:
```
NEXT_PUBLIC_WEBSOCKET_URL=https://your-service.up.railway.app
```

Get this from Railway WebSocket service → Networking tab.

---

### Issue 4: CORS Errors

**Symptoms:**
- Browser console shows CORS errors
- WebSocket connection rejected

**Solution:**

1. **In Railway WebSocket Service:**
   - Go to Settings → Variables
   - Add: `ALLOWED_ORIGINS=https://your-app.vercel.app`
   - Replace with your actual Vercel URL

2. **In Vercel:**
   - Add: `ALLOWED_ORIGINS=https://your-app.vercel.app`

---

### Issue 5: Railway Service Sleeping

**Symptoms:**
- WebSocket works initially, then stops
- Health check fails after 30 minutes

**Solution:**

Set up keep-alive cron job:
1. Go to [cron-job.org](https://cron-job.org)
2. Create account
3. Create cron job:
   - Title: "Keep WebSocket Alive"
   - URL: `https://your-websocket-service.up.railway.app/health`
   - Schedule: Every 10 minutes

---

### Issue 6: Build Timeout

**Symptoms:**
- Deployment times out during build
- "Build failed" after long time

**Solution:**

1. Check if all dependencies are in `package.json`
2. Remove unnecessary dependencies
3. Ensure `.next` is in `.gitignore`
4. Try building locally first to identify slow steps

---

### Issue 7: Environment Variables Not Loading

**Symptoms:**
- `process.env.DATABASE_URL` is undefined
- Runtime errors accessing environment variables

**Solution:**

1. **In Vercel:**
   - Ensure variables are set for "Production" environment
   - Redeploy after adding variables

2. **In code:**
   - Use `process.env.VAR_NAME` (not `import.meta.env`)
   - Restart deployment after adding variables

---

### Issue 8: TypeScript Errors in Production Build

**Symptoms:**
- Build fails with TypeScript errors
- Type checking fails in production

**Solution:**

Vercel skips type validation by default. If you see errors:

```bash
# Run type check locally
bun run lint

# Fix any errors
```

---

## 🔍 Debugging Steps

### 1. Check Vercel Build Logs

1. Go to Vercel Dashboard → Your Project
2. Click on the failed deployment
3. Click "Build Logs" tab
4. Scroll to find the error message
5. Copy the exact error message

### 2. Check Railway Logs

1. Go to Railway Dashboard → Your Service
2. Click "Logs" tab
3. Look for error messages
4. Check if service is running (green)

### 3. Test Endpoints Locally

```bash
# Test API routes
curl http://localhost:3000/api/hq/by-code/8993

# Test WebSocket health
curl http://localhost:3003/health

# Test database connection
psql $DATABASE_URL -c "SELECT 1;"
```

### 4. Verify Environment Variables

```bash
# List all environment variables (Linux/Mac)
env | grep -E "DATABASE_URL|WEBSOCKET|NODE_ENV"
```

---

## 🚀 Quick Fix Checklist

Before redeploying, verify:

- [ ] DATABASE_URL is set in Vercel (Production)
- [ ] NEXT_PUBLIC_WEBSOCKET_URL is set in Vercel
- [ ] ALLOWED_ORIGINS is set in both Vercel and Railway
- [ ] Railway PostgreSQL service is running (green)
- [ ] Railway WebSocket service is running (green)
- [ ] Local build succeeds: `bun run build`
- [ ] No linting errors: `bun run lint`
- [ ] Prisma Client can be generated: `bunx prisma generate`
- [ ] `.env.production` exists (for local testing)
- [ ] GitHub repository has latest code

---

## 🔄 Redeployment Steps

After fixing issues:

```bash
# 1. Commit fixes
git add .
git commit -m "Fix deployment issues"
git push origin main

# 2. Redeploy to Vercel
vercel --prod

# 3. Monitor deployment
vercel logs --follow
```

---

## 📞 Getting Help

If you're still seeing errors:

1. **Copy the exact error message** from build logs
2. **Note which phase failed**:
   - Build phase
   - Deployment phase
   - Runtime (after deployment)
3. **Check which service failed**:
   - Vercel (Frontend + API)
   - Railway (WebSocket)
   - Railway (Database)

---

## ✅ Verification Commands

After deployment, verify:

```bash
# Test frontend
curl https://your-app.vercel.app

# Test API
curl https://your-app.vercel.app/api/hq/by-code/8993

# Test WebSocket
curl https://your-websocket.up.railway.app/health

# Expected WebSocket response:
# {"status":"healthy","service":"tracking-service","timestamp":"...","uptime":123.456,"connectedClients":{"hq":0,"patrols":0}}
```

---

## 🎯 Most Common Fix

**80% of deployment failures are due to missing environment variables.**

**Quick Fix:**
1. Go to Vercel Dashboard → Settings → Environment Variables
2. Add these for Production:
   - `DATABASE_URL` = (from Railway PostgreSQL)
   - `NEXT_PUBLIC_WEBSOCKET_URL` = (from Railway WebSocket)
   - `NODE_ENV` = `production`
   - `ALLOWED_ORIGINS` = (your Vercel URL)
3. Click Save
4. Redeploy: `vercel --prod`

---

## 🔧 Manual Deployment (If Vercel Fails)

If Vercel continues to fail, try:

### Option 1: Use Vercel CLI with Force

```bash
# Remove cached build
vercel rm --yes

# Fresh deployment
vercel --prod --force
```

### Option 2: Check Vercel Project Settings

1. Go to Vercel Dashboard → Your Project
2. Settings → General
3. Verify:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

### Option 3: Check Git Repository

```bash
# Verify latest code is pushed
git log --oneline -5

# Push if needed
git push origin main
```

---

## 📊 Deployment Status Table

| Component | Status | Health Check |
|-----------|--------|--------------|
| Vercel Frontend | ☐ Check | `curl https://your-app.vercel.app` |
| Vercel API | ☐ Check | `curl https://your-app.vercel.app/api/hq/by-code/8993` |
| Railway WebSocket | ☐ Check | `curl https://your-websocket.railway.app/health` |
| Railway PostgreSQL | ☐ Check | `psql $DATABASE_URL -c "SELECT 1;"` |

---

**Follow this guide to identify and fix the deployment issue!**
