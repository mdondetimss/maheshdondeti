# 🚀 Deployment Guide - Vercel

This guide walks you through deploying your portfolio website to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free)
- Git installed locally

## Option 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push to GitHub

```bash
cd D:\GIT-REPOS\maheshdondeti
git add .
git commit -m "Add portfolio website with AI skills"
git push origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign in" and choose GitHub
3. Click "New Project"
4. Select your `maheshdondeti` repository
5. Configure project settings:
   - **Framework Preset**: "Other"
   - **Build Command**: Leave blank (static site)
   - **Output Directory**: Leave blank
   - **Install Command**: Leave blank
6. Click "Deploy"

✅ Your site will be live in seconds at a URL like: `https://maheshdondeti.vercel.app`

## Option 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
cd D:\GIT-REPOS\maheshdondeti
vercel --prod
```

Follow the prompts:
- Link to existing project or create new
- Confirm project settings
- Site deploys automatically

## Option 3: Git Integration (Auto-Deploy)

### Step 1: Connect Vercel to GitHub

1. Push code to GitHub
2. Vercel > Settings > Git Integrations
3. Connect GitHub repository
4. Enable "Automatic deployments on push"

Now every push to main automatically deploys!

## Configuration

### Custom Domain

1. Vercel Dashboard > Project Settings > Domains
2. Add your custom domain
3. Update DNS records with values from Vercel
4. Wait for DNS propagation (typically 24-48 hours)

### Environment Variables (if needed)

Vercel > Settings > Environment Variables

For this static site, none are required.

## Project Settings Reference

| Setting | Value |
|---------|-------|
| Framework | Other (Static) |
| Build Command | (empty) |
| Output Directory | (empty) |
| Install Command | (empty) |

## Verification

After deployment:

1. ✅ Check site loads at Vercel URL
2. ✅ Verify all sections scroll smoothly
3. ✅ Test responsive design on mobile
4. ✅ Check all links work correctly
5. ✅ Verify animations are smooth
6. ✅ Test contact links

## Troubleshooting

### Blank Page / 404 Error

**Solution**: Vercel > Project Settings > Rewrite Rules ensure correct routing:
```json
{
  "rewrites": [
    {
      "source": "/:path*",
      "destination": "/index.html"
    }
  ]
}
```

### Styles Not Loading

**Solution**: Verify CSS/JS paths in `index.html`:
```html
<link rel="stylesheet" href="css/styles.css">
<script src="js/script.js"></script>
```

### Slow Performance

**Solution**: 
- Optimize images if added
- Minify CSS/JS (optional for static site)
- Use Vercel's Analytics dashboard

## Monitoring & Analytics

Access in Vercel Dashboard:

1. **Deployments** - View all versions
2. **Analytics** - Performance metrics
3. **Function Logs** - See errors
4. **Environment** - Configuration
5. **Integrations** - Third-party services

## Update & Maintenance

### Making Changes

1. Edit files locally
2. Test in browser
3. `git commit` and `git push`
4. Vercel auto-deploys (if enabled)

### Rollback Previous Version

1. Vercel Dashboard > Deployments
2. Find previous deployment
3. Click "..." > "Promote to Production"

## Performance Tips

✅ **Already Optimized**:
- Lightweight CSS & JS
- No heavy frameworks
- Fast animations
- Minimal dependencies

🚀 **Further Optimization**:
- Add images as WebP format
- Use Vercel Image Optimization
- Enable compression
- Lazy load content

## Security

Vercel provides:
- ✅ HTTPS/SSL by default
- ✅ DDoS protection
- ✅ Security headers included
- ✅ Automatic backups
- ✅ SOC 2 compliant

## Support & Resources

- Vercel Docs: https://vercel.com/docs
- GitHub Issues: https://github.com/mdondetimss/maheshdondeti/issues
- Vercel Support: https://vercel.com/support

## Next Steps

After deployment:

1. 📊 Set up custom analytics (optional)
2. 📧 Add email notifications for deployments
3. 🔗 Add portfolio link to LinkedIn
4. 📱 Update social media profiles
5. 🎯 Monitor site performance

---

**Deployed! Your portfolio is now live on Vercel. Share your unique URL with recruiters and clients!**
