# ▲ How to Configure Vercel
## Complete Step-by-Step Guide

---

## 📋 Table of Contents
1. [Create Vercel Account](#create-vercel-account)
2. [Install Vercel CLI](#install-vercel-cli)
3. [Deploy Your Project](#deploy-your-project)
4. [Configure Environment Variables](#configure-environment-variables)
5. [Manage Deployments](#manage-deployments)
6. [Common Vercel Tasks](#common-vercel-tasks)

---

## 1. Create Vercel Account

### Step 1.1: Sign Up
1. Go to **[vercel.com](https://vercel.com)**
2. Click **"Sign Up"** button (top right)
3. Choose your signup method:
   - **Continue with GitHub** (recommended)
   - Continue with GitLab
   - Continue with Bitbucket
   - Or sign up with email

4. If using GitHub:
   - Authorize Vercel to access your GitHub
   - This allows easy deployments from your repository

5. Fill in your profile:
   - **Username**: Your unique username
   - **Email**: Your email address
   - **Password**: Create a strong password

6. Click **"Continue"**

7. Verify your email if prompted

### Step 1.2: Understand Your Dashboard

After logging in, you'll see:
- **Overview** - Recent activity and projects
- **Your Projects** - List of your deployed projects
- **Add New...** - Button to create new project
- **Teams** - If you're part of a team
- **Settings** - Account settings

---

## 2. Install Vercel CLI

### Step 2.1: Install CLI (Recommended)

The Vercel CLI makes deployment easier from your terminal.

**Using npm:**
```bash
npm install -g vercel
```

**Using yarn:**
```bash
yarn global add vercel
```

**Using bun:**
```bash
bun install -g vercel
```

### Step 2.2: Verify Installation

```bash
vercel --version

# Expected output:
# Vercel CLI XX.X.X
```

### Step 2.3: Login to Vercel

```bash
vercel login
```

You'll see:
```
Vercel CLI XX.X.X
? Log in to Vercel
```

1. Press **Enter** to continue
2. Choose your login method (usually GitHub)
3. A browser window will open
4. Authorize Vercel if prompted
5. You'll see:
   ```
   ✓ Success! Logged in as your-username
   ```

### Step 2.4: Link Your Project (Optional)

If you want to link your local project to Vercel:

```bash
cd /home/z/my-project
vercel link
```

Follow the prompts:
1. **Link to existing project?** No
2. **What's your project's name?** military-patrol-tracking-system
3. **In which directory is your code located?** ./

This creates a `.vercel` directory with project configuration.

---

## 3. Deploy Your Project

### Method A: Deploy via Vercel CLI (Recommended)

#### Step 3.1: Navigate to Project

```bash
cd /home/z/my-project
```

#### Step 3.2: Deploy to Production

```bash
vercel --prod --yes
```

**What this does:**
- `--prod` - Deploy to production environment
- `--yes` - Auto-confirm all prompts (non-interactive)

**You'll see:**
```
Vercel CLI XX.X.X
🔍  Inspect: https://vercel.com/your-username/military-patrol-system/XXXXX
🔍  Preview: https://military-patrol-system-XXXXX.vercel.app
📦  Build logs...

✅ Production: https://military-patrol-system.vercel.app [2m]
```

**Save the production URL** - this is your application's public URL!

#### Step 3.3: What Happens During Deployment

Vercel will:
1. **Detect framework** - Automatically detects Next.js
2. **Install dependencies** - Runs `npm install`
3. **Run build script** - Runs `vercel-build` (which runs `prisma generate && next build`)
4. **Generate static assets** - Creates optimized production build
5. **Deploy to CDN** - Uploads to Vercel's global CDN
6. **Assign URL** - Gives you a production URL

#### Step 3.4: Monitor Deployment

```bash
# View deployment logs
vercel logs --follow

# View recent deployments
vercel list
```

---

### Method B: Deploy via Vercel Website

#### Step 3.1: Go to Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Login if not already logged in
3. Click **"Add New..."** → **"Project"**

#### Step 3.2: Import Repository

1. You'll see your GitHub repositories
2. Find **`military-patrol-tracking-system`**
3. Click **"Import"**

#### Step 3.3: Configure Project

You'll see configuration options:

**Framework Preset:**
- Should auto-detect: **Next.js**

**Root Directory:**
- Leave as: `./`

**Build Command:**
- Should auto-fill: `npm run build` or `yarn build`

**Output Directory:**
- Should auto-fill: `.next`

**Install Command:**
- Should auto-fill: `npm install` or `yarn install`

#### Step 3.4: Add Environment Variables (IMPORTANT!)

**Don't skip this step!**

Scroll down to **"Environment Variables"** section.

Click **"Add New"** and add these variables:

**Variable 1: DATABASE_URL**
- **Name:** `DATABASE_URL`
- **Value:** `postgresql://...` (from Railway PostgreSQL)
- **Environments:** Select ALL: Production, Preview, Development
- Click **"Add"**

**Variable 2: NEXT_PUBLIC_WEBSOCKET_URL**
- **Name:** `NEXT_PUBLIC_WEBSOCKET_URL`
- **Value:** `https://...railway.app` (from Railway WebSocket)
- **Environments:** Select ALL: Production, Preview, Development
- Click **"Add"**

**Variable 3: NODE_ENV**
- **Name:** `NODE_ENV`
- **Value:** `production`
- **Environments:** Select: Production only
- Click **"Add"**

**Variable 4: ALLOWED_ORIGINS**
- **Name:** `ALLOWED_ORIGINS`
- **Value:** `https://your-app.vercel.app` (your Vercel URL - you'll get this after first deploy)
- **Environments:** Select ALL: Production, Preview, Development
- Click **"Add"**

⚠️ **Important:** For ALLOWED_ORIGINS, you may need to:
1. Deploy first
2. Get the URL
3. Come back and add this variable
4. Redeploy

#### Step 3.5: Deploy

Click the **"Deploy"** button

Vercel will:
1. Clone your repository
2. Install dependencies
3. Build the project
4. Deploy to CDN

Wait for deployment (usually 1-3 minutes).

#### Step 3.6: Get Your URL

After successful deployment, you'll see:
```
🎉 Deployed!
Production: https://military-patrol-system.vercel.app
```

**Copy this URL** - this is your application's public URL!

---

## 4. Configure Environment Variables

### Step 4.1: Access Environment Variables

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your project
3. Click **"Settings"** tab (top navigation)
4. Click **"Environment Variables"** (left sidebar)

### Step 4.2: Add Variables

Click **"Add New"** button

**Required Variables:**

| Variable Name | Value | Environments |
|---------------|-------|--------------|
| `DATABASE_URL` | `postgresql://user:pass@host:port/db` | Production, Preview, Development |
| `NEXT_PUBLIC_WEBSOCKET_URL` | `https://service.up.railway.app` | Production, Preview, Development |
| `NODE_ENV` | `production` | Production |
| `ALLOWED_ORIGINS` | `https://your-app.vercel.app` | Production, Preview, Development |

**How to get the values:**

- **DATABASE_URL:** From Railway → PostgreSQL service → Variables tab
- **NEXT_PUBLIC_WEBSOCKET_URL:** From Railway → WebSocket service → Networking tab
- **NODE_ENV:** Type `production`
- **ALLOWED_ORIGINS:** Your Vercel URL (from the deployment)

### Step 4.3: Understanding Environment Scopes

Vercel has three environments:

1. **Production** (`NODE_ENV=production`)
   - Your live site
   - Accessible via custom domain or `*.vercel.app`
   - Highest priority for environment variables

2. **Preview** (`NODE_ENV=production` but on preview branches)
   - Created for each git branch/PR
   - URL: `https://branch-name.project-name.vercel.app`
   - Uses preview environment variables

3. **Development** (`NODE_ENV=development`)
   - Local development
   - Uses development environment variables

**Best Practice:**
- Set variables for **ALL** environments unless you need different values
- This prevents issues when deploying to different environments

### Step 4.4: Redeploy After Adding Variables

**Important:** Vercel does NOT automatically redeploy when you add environment variables!

**To redeploy:**

**Option A: Via CLI**
```bash
vercel --prod
```

**Option B: Via Dashboard**
1. Go to **"Deployments"** tab
2. Find your latest deployment
3. Click the three dots (...) menu
4. Click **"Redeploy"**

### Step 4.5: Verify Variables Are Set

**Check in deployment logs:**
1. Go to **"Deployments"** tab
2. Click on a deployment
3. Scroll to "Build Output"
4. Look for environment variable usage

**Test in your code:**
Add a temporary log to verify:
```typescript
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Set' : 'Not set');
console.log('WEBSOCKET_URL:', process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'Not set');
```

---

## 5. Manage Deployments

### View All Deployments

1. Go to your project
2. Click **"Deployments"** tab
3. You'll see:
   - **Production** deployments (green)
   - **Preview** deployments (gray)
   - **Canceled** deployments (red)

### View Deployment Details

Click on any deployment to see:
- **Overview** - Build time, status, URL
- **Build Logs** - Complete build output
- **Functions** - Serverless function logs
- **Git Commit** - Commit message and changes

### Promote to Production

If you want to promote a preview deployment to production:

1. Go to **"Deployments"** tab
2. Find the preview deployment
3. Click the three dots (...) menu
4. Click **"Promote to Production"**

### Rollback to Previous Deployment

If something goes wrong:

1. Go to **"Deployments"** tab
2. Find a previous successful deployment
3. Click the three dots (...) menu
4. Click **"Promote to Production"**

This will make the old deployment the current production.

### Cancel Running Deployment

If a deployment is stuck or taking too long:

1. Go to **"Deployments"** tab
2. Find the running deployment
3. Click **"Cancel"**

---

## 6. Common Vercel Tasks

### View Real-Time Logs

**Via CLI:**
```bash
# Follow logs in real-time
vercel logs --follow

# View logs for specific deployment
vercel logs <deployment-url>

# View logs for production
vercel logs --prod
```

**Via Dashboard:**
1. Go to **"Deployments"** tab
2. Click on a deployment
3. Click **"Build Logs"** or **"Function Logs"**

### Set Custom Domain

1. Go to your project
2. Click **"Settings"** tab
3. Click **"Domains"**
4. Click **"Add"**
5. Enter your domain (e.g., `patrol.yourcompany.com`)
6. Update DNS records as shown
7. Wait for DNS propagation (usually 5-60 minutes)

### Analyze Performance

1. Go to your project
2. Click **"Analytics"** tab
3. You'll see:
   - Page views
   - Unique visitors
   - Web Vitals (Core Web Vitals)
   - Top pages

### View Project Settings

1. Go to your project
2. Click **"Settings"** tab
3. Available settings:
   - **General** - Project name, description
   - **Git** - Repository connection
   - **Build & Development Settings** - Build commands, environment
   - **Environment Variables** - Environment configuration
   - **Domains** - Custom domains
   - **Functions** - Function configuration
   - **Edge Config** - Edge configuration

### Delete Project

⚠️ **Warning:** This cannot be undone!

1. Go to your project
2. Click **"Settings"** tab
3. Scroll to bottom
4. Click **"Delete Project"**
5. Type project name to confirm
6. Click **"Delete"`

---

## 🔧 Vercel CLI Commands Reference

### Deployment Commands

```bash
# Deploy to production
vercel --prod

# Deploy to preview
vercel

# Force redeploy
vercel --force

# Deploy with specific environment
vercel --env=production
```

### Project Management

```bash
# List all projects
vercel list

# Link current directory to project
vercel link

# Unlink current directory
vercel unlink

# Switch to different project
vercel switch
```

### Logs and Monitoring

```bash
# View real-time logs
vercel logs --follow

# View logs for specific deployment
vercel logs <deployment-id>

# View production logs
vercel logs --prod
```

### Environment Variables

```bash
# List environment variables (CLI only shows values locally)
vercel env ls

# Pull environment variables to .env file
vercel env pull .env.local

# Add environment variable via CLI
vercel env add VARIABLE_NAME
```

### Domain Management

```bash
# List domains
vercel domains ls

# Add domain
vercel domains add patrol.yourcompany.com
```

---

## 🎯 Quick Reference: Vercel URLs

After configuration, you'll have:

| Type | URL Format | Example |
|------|------------|---------|
| Production | `https://project-name.vercel.app` | `https://military-patrol.vercel.app` |
| Preview | `https://branch-name.project-name.vercel.app` | `https://feature-abc.military-patrol.vercel.app` |
| Custom Domain | `https://your-custom-domain.com` | `https://patrol.yourcompany.com` |

---

## 🔧 Troubleshooting Vercel

### Issue: Build Fails

**Symptoms:**
- Deployment shows "Build Failed"
- Red status indicator

**Solutions:**
1. Check build logs for specific error
2. Verify `package.json` has correct scripts
3. Ensure all dependencies are in `package.json`
4. Test build locally: `bun run build`

### Issue: Environment Variables Not Working

**Symptoms:**
- `process.env.VARIABLE` is undefined
- Features not working

**Solutions:**
1. Verify variables are set for correct environment (Production)
2. Redeploy after adding variables (Vercel doesn't auto-redeploy)
3. Check variable name spelling (case-sensitive)
4. Ensure `NEXT_PUBLIC_` prefix for client-side variables

### Issue: Deployment Timeout

**Symptoms:**
- Build takes too long
- "Deployment timeout" error

**Solutions:**
1. Check if build is stuck on a specific step
2. Reduce build time by optimizing dependencies
3. Increase build timeout (in project settings)
4. Try deploying again (sometimes temporary issue)

### Issue: 500 Errors in Production

**Symptoms:**
- Frontend loads but API routes fail
- "Internal Server Error"

**Solutions:**
1. Check function logs in Vercel dashboard
2. Verify DATABASE_URL is correct
3. Ensure Prisma Client is generated (check `vercel-build` script)
4. Test API endpoints locally

### Issue: WebSocket Not Connecting

**Symptoms:**
- Real-time features don't work
- Browser console shows WebSocket errors

**Solutions:**
1. Verify NEXT_PUBLIC_WEBSOCKET_URL is set
2. Check Railway WebSocket service is running
3. Test WebSocket health endpoint
4. Verify ALLOWED_ORIGINS includes Vercel URL

---

## ✅ Vercel Configuration Summary

After completing all steps, you'll have:

✅ **Vercel Account**
- Account created and logged in
- CLI installed and authenticated
- Project linked

✅ **Project Deployed**
- Frontend deployed to production
- API routes deployed
- Production URL obtained

✅ **Environment Variables Configured**
- DATABASE_URL set
- NEXT_PUBLIC_WEBSOCKET_URL set
- NODE_ENV set
- ALLOWED_ORIGINS set
- Variables set for all environments

✅ **Deployment Management**
- Can view logs
- Can redeploy
- Can rollback if needed

---

## 🎯 Complete Configuration Checklist

### Railway
- [ ] Account created
- [ ] PostgreSQL service deployed
- [ ] DATABASE_URL copied
- [ ] Schema pushed: `bunx prisma db push`
- [ ] Database seeded: `bun run db:seed`
- [ ] WebSocket service deployed
- [ ] WebSocket URL copied
- [ ] Environment variables added (NODE_ENV, PORT, ALLOWED_ORIGINS)
- [ ] Health check tested
- [ ] Keep-alive cron job created

### Vercel
- [ ] Account created
- [ ] CLI installed: `npm install -g vercel`
- [ ] Logged in: `vercel login`
- [ ] Project deployed: `vercel --prod`
- [ ] Production URL obtained
- [ ] DATABASE_URL added (all environments)
- [ ] NEXT_PUBLIC_WEBSOCKET_URL added (all environments)
- [ ] NODE_ENV added (production)
- [ ] ALLOWED_ORIGINS added (all environments)
- [ ] Redeployed after adding variables

---

**Both Railway and Vercel are now configured! 🚀**

Next: Test your deployment (see TESTING.md or DEPLOYMENT-STATUS.md)
