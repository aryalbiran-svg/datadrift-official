# Vercel Deployment Guide for Data Drift Website

## 🚀 Quick Deploy Steps

### 1. Push vercel.json to GitHub
```bash
git add vercel.json
git commit -m "Add Vercel configuration for SPA routing"
git push origin main
```

### 2. Vercel Will Auto-Redeploy
- Vercel detects the new commit
- Automatically rebuilds with the new configuration
- The 404 error will be fixed!

---

## 🔧 What the Fix Does

### Problem:
- React Router manages routes client-side (`/`, `/about`, `/services`, etc.)
- When you visit `datadrift-official.vercel.app/about` directly, Vercel looks for an actual `/about` file
- It doesn't exist → **404: NOT_FOUND** error

### Solution (`vercel.json`):
```json
"rewrites": [
  {
    "source": "/(.*)",
    "destination": "/index.html"
  }
]
```
- This tells Vercel: "For ANY route, serve `index.html`"
- React Router then takes over and displays the correct page
- All routes now work: `/`, `/about`, `/services`, `/contact`, `/admin`, etc.

---

## ✅ After Deployment Checklist

### Test These URLs (replace with your domain):
- ✅ https://datadrift-official.vercel.app/ (Homepage)
- ✅ https://datadrift-official.vercel.app/about (About page)
- ✅ https://datadrift-official.vercel.app/services (Services page)
- ✅ https://datadrift-official.vercel.app/contact (Contact page)
- ✅ https://datadrift-official.vercel.app/admin (Admin login)

### All should work without 404 errors!

---

## 🌐 Environment Variables Setup

### In Vercel Dashboard:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add these variables:

```
Name: VITE_DEVV_PROJECT_ID
Value: [Your Devv project ID]

Name: VITE_DEVV_API_KEY  
Value: [Your Devv API key]
```

### Where to find these values:
- In Devv AI dashboard → Project Settings → API Keys
- **Important**: These are required for the admin login and database features to work

---

## 🔍 Troubleshooting

### Issue: Still Getting 404 After Deploying vercel.json

**Solution:**
1. Check Vercel deployment logs for errors
2. Ensure `vercel.json` is in the root directory (not in `/src`)
3. Trigger a new deployment:
   ```bash
   git commit --allow-empty -m "Trigger redeploy"
   git push origin main
   ```

### Issue: Admin Login Not Working

**Causes:**
- Missing environment variables
- API keys not configured in Vercel

**Solution:**
1. Check Vercel dashboard → Environment Variables
2. Add `VITE_DEVV_PROJECT_ID` and `VITE_DEVV_API_KEY`
3. Redeploy after adding variables

### Issue: Contact Form Submissions Not Saving

**Causes:**
- Database connection issue
- Environment variables missing

**Solution:**
1. Check browser console for errors (F12)
2. Verify environment variables are set
3. Test locally first with `npm run dev`

### Issue: Slow Loading Times

**Solution:**
- Vercel automatically uses CDN (already optimized)
- The `vercel.json` config includes cache headers for static assets
- Images from Unsplash are already optimized
- No additional action needed

---

## 📊 Performance Optimization (Already Configured)

The `vercel.json` includes:
```json
"headers": [
  {
    "source": "/assets/(.*)",
    "headers": [
      {
        "key": "Cache-Control",
        "value": "public, max-age=31536000, immutable"
      }
    ]
  }
]
```

This means:
- CSS, JS, and image assets are cached for 1 year
- Faster subsequent page loads
- Reduced bandwidth usage

---

## 🎯 Custom Domain Setup (After Fix Works)

### 1. In Vercel:
- Go to project settings → Domains
- Click "Add Domain"
- Enter your domain (e.g., `datadrift.com`)

### 2. In Your Domain Registrar:
Add these DNS records:

**For Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 3. Wait for DNS Propagation:
- Usually 5-30 minutes
- Check status: https://dnschecker.org/

---

## 🔒 Security Checklist

- ✅ Environment variables hidden (not in code)
- ✅ HTTPS enabled automatically by Vercel
- ✅ Admin routes protected with authentication
- ✅ Database tables have proper permissions (read/write controls)
- ✅ Master admin email protected
- ✅ No sensitive data in frontend code

---

## 📝 Common Commands

### Local Development:
```bash
npm install          # Install dependencies
npm run dev          # Start development server (http://localhost:5173)
npm run build        # Build for production (creates /dist folder)
npm run preview      # Preview production build locally
```

### Git Deployment:
```bash
git add .
git commit -m "Your commit message"
git push origin main    # Triggers auto-deploy on Vercel
```

### Manual Vercel Deploy (optional):
```bash
npm i -g vercel        # Install Vercel CLI
vercel login           # Login to Vercel
vercel                 # Deploy to preview
vercel --prod          # Deploy to production
```

---

## 🎉 Success Indicators

Your deployment is successful when:
- ✅ All pages load without 404 errors
- ✅ Navigation between pages works smoothly
- ✅ Admin login sends OTP emails
- ✅ Admin dashboard loads with all tabs
- ✅ Contact form submissions save to database
- ✅ Homepage shows dynamic stats (projects, clients, team count)
- ✅ All animations and styles look correct

---

## 📞 Need Help?

### Check These First:
1. **Vercel Deployment Logs**: Shows build errors
2. **Browser Console** (F12): Shows runtime errors
3. **Network Tab** (F12): Shows failed API calls

### Common Error Messages:

**"404: NOT_FOUND"**
→ Missing `vercel.json` or incorrect configuration

**"Failed to fetch"**
→ Environment variables not set in Vercel

**"Invalid API key"**
→ Wrong API key in environment variables

**"Unauthorized"**
→ Admin access not granted in database

---

## 🚀 Next Steps After Successful Deploy

1. **Test Everything Thoroughly**:
   - All page navigation
   - Contact form submission
   - Admin login and dashboard
   - All 9 admin tabs functionality

2. **Add Custom Domain**:
   - Follow custom domain setup above
   - Update DNS records
   - Wait for propagation

3. **Set Up Monitoring** (Optional):
   - Vercel Analytics (built-in)
   - Google Analytics
   - Error tracking (Sentry)

4. **Announce Your Website**:
   - Share on company Instagram
   - Update Google Business Profile
   - Submit to search engines

---

**Your Data Drift website is now live! 🎉**
