# Deployment Guide for MD Store

## 🚨 IMPORTANT: Blank/White Page Fix

If you see a **blank white page** on your live site at **mddrops.store**, it's because **environment variables are missing** in your hosting platform.

## Quick Fix Instructions

### For Netlify Users (FOLLOW THESE STEPS)

1. **Go to Netlify Dashboard**: https://app.netlify.com/
2. **Click on your site** (mddrops)
3. Click **Site settings** (top navigation bar)
4. Click **Environment variables** (in left sidebar under "Build & deploy")
5. Click **Add a variable** button (green button)

6. **Add FIRST variable:**
   - Click "Add a single variable"
   - **Key**: `VITE_SUPABASE_URL`
   - **Value**: `https://0ec90b57d6e95fcbda19832f.supabase.co`
   - Click **"Create variable"**

7. **Add SECOND variable:**
   - Click **"Add a variable"** again
   - Click "Add a single variable"
   - **Key**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw`
   - Click **"Create variable"**

8. **Redeploy your site:**
   - Click **"Deploys"** (top navigation)
   - Click **"Trigger deploy"** button (top right)
   - Select **"Deploy site"**
   - Wait 1-2 minutes for deployment to complete

9. **Clear your browser cache:**
   - Windows: Press **Ctrl + Shift + R**
   - Mac: Press **Cmd + Shift + R**
   - Or open in incognito/private window

10. **Visit your site**: https://mddrops.store (should now work!)

---

### For Vercel Users

1. **Go to Vercel Dashboard**: https://vercel.com/dashboard
2. **Click on your project**
3. Click **Settings** tab
4. Click **Environment Variables** (left sidebar)

5. **Add FIRST variable:**
   - Key: `VITE_SUPABASE_URL`
   - Value: `https://0ec90b57d6e95fcbda19832f.supabase.co`
   - Select: **Production, Preview, and Development**
   - Click **"Save"**

6. **Add SECOND variable:**
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw`
   - Select: **Production, Preview, and Development**
   - Click **"Save"**

7. **Redeploy:**
   - Go to **"Deployments"** tab
   - Click the three dots **(...)**  on the latest deployment
   - Click **"Redeploy"**
   - Confirm redeploy

8. **Clear browser cache** and visit your site

---

## Environment Variables (Copy-Paste Ready)

```bash
VITE_SUPABASE_URL=https://0ec90b57d6e95fcbda19832f.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw
```

---

## Build Settings (Verify These)

Make sure your hosting platform has these settings:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 18.x or higher

---

## Troubleshooting

### Still seeing a blank page after adding environment variables?

1. **Verify variables are saved**
   - Go back to Environment Variables section
   - Check both variables are listed

2. **Redeploy** (this is critical!)
   - Adding env variables doesn't auto-redeploy
   - You MUST manually trigger a new deployment

3. **Clear ALL browser data** for your site
   - Or test in incognito/private window
   - Or test on a different device

4. **Check browser console for errors**
   - Press F12 to open DevTools
   - Go to Console tab
   - Look for red error messages
   - Screenshot and share any errors you see

5. **Check if Supabase is accessible**
   - Open: https://0ec90b57d6e95fcbda19832f.supabase.co
   - You should see a JSON response (not an error)

### How to verify it's working

After deploying with environment variables, you should see:
- Your homepage with products
- Header navigation
- Footer
- No blank white page

---

## Testing Locally

To test the site locally before deploying:

```bash
npm install
npm run dev
```

The site will open at `http://localhost:5173`

If it works locally but not on the live site, the environment variables are definitely the issue.
