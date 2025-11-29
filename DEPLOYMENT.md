# Deployment Guide - Shreve Cleaning Website

## Quick Start Deployment to Vercel

### Prerequisites
- GitHub account
- Vercel account (free tier available)
- Your code pushed to a GitHub repository

### Step-by-Step Deployment

#### 1. Prepare Your Repository

```bash
# Initialize git repository if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Shreve Cleaning website"

# Add your GitHub remote repository
git remote add origin https://github.com/yourusername/shreve-cleaning.git

# Push to GitHub
git push -u origin main
```

#### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Import your repository
4. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)

5. Add Environment Variables (if using contact forms):
   - Click "Environment Variables"
   - Add your email service credentials (see `.env.local.example`)

6. Click "Deploy"

Your site will be live in 2-3 minutes at `your-project.vercel.app`

#### 3. Add Custom Domain

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your domain (e.g., `shrevecleaning.com`)
4. Follow DNS configuration instructions:

**For most domain registrars:**
- Add A record: `76.76.21.21`
- Add CNAME record: `cname.vercel-dns.com`

**Or use Vercel nameservers:**
- `ns1.vercel-dns.com`
- `ns2.vercel-dns.com`

5. Wait for DNS propagation (usually 15-60 minutes)

#### 4. Update Site URLs

After adding your domain, update these files:

**`app/sitemap.ts`**:
```typescript
const baseUrl = 'https://yourdomain.com'; // Update this
```

**`lib/schema.ts`**:
```typescript
'@id': 'https://yourdomain.com', // Update all instances
url: 'https://yourdomain.com',
```

Commit and push changes:
```bash
git add .
git commit -m "Update domain URLs"
git push
```

Vercel will automatically redeploy.

## Post-Deployment Checklist

### Immediate Tasks

- [ ] Test all pages on mobile and desktop
- [ ] Test contact form submission
- [ ] Test quote request form submission
- [ ] Verify phone number click-to-call works on mobile
- [ ] Check all navigation links
- [ ] Verify floating call button appears on all pages

### SEO Setup (Within 24 hours)

#### Google Search Console
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add your property (domain or URL prefix)
3. Verify ownership (easiest via DNS TXT record or HTML meta tag)
4. Submit sitemap: `https://yourdomain.com/sitemap.xml`
5. Request indexing for main pages

#### Google Analytics
1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get Measurement ID (starts with G-)
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
4. Create analytics component and add to layout (if desired)

#### Google Business Profile
1. Go to [business.google.com](https://business.google.com)
2. Create or claim business listing
3. Add:
   - Business name: Shreve Cleaning
   - Category: Commercial Cleaning Service
   - Address: Your business address
   - Phone: (479) 445-3613
   - Website: https://yourdomain.com
   - Hours: 24/7 (or your actual hours)
   - Services: Office cleaning, warehouse cleaning, etc.
   - Photos: Add professional photos
   - Description: Use SEO-rich description
4. Verify business (usually by phone or postcard)

### SEO Optimization (Within 1 week)

#### Local Directory Listings
Submit your business to:
- [ ] Yelp for Business
- [ ] Better Business Bureau (BBB)
- [ ] Yellow Pages
- [ ] Angi (formerly Angie's List)
- [ ] Thumbtack
- [ ] HomeAdvisor
- [ ] Northwest Arkansas Chamber of Commerce
- [ ] Local city directories (Fayetteville, Bentonville, Rogers, Springdale)

Ensure NAP (Name, Address, Phone) consistency across all listings.

#### Social Media Setup
- [ ] Facebook Business Page
- [ ] LinkedIn Company Page
- [ ] Instagram Business Account (optional)

Update social media links in:
- `components/layout/Footer.tsx`
- `lib/schema.ts` (sameAs property)

### Performance Monitoring

#### Web Vitals Check
1. Run Lighthouse audit in Chrome DevTools
2. Check PageSpeed Insights: [pagespeed.web.dev](https://pagespeed.web.dev)
3. Aim for:
   - Performance: 90+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 100

#### Monitor in Vercel
- Check Analytics in Vercel dashboard
- Review Web Vitals metrics
- Monitor error rates

## Email Form Configuration

### Option 1: EmailJS (Easiest)

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create email service (Gmail, Outlook, etc.)
3. Create email template with placeholders:
   ```
   From: {{name}} ({{email}})
   Phone: {{phone}}
   Company: {{company}}
   Service: {{serviceType}}
   Message: {{message}}
   ```
4. Get Service ID, Template ID, and Public Key
5. Add to environment variables in Vercel
6. Update form components to use EmailJS SDK

### Option 2: Resend (Production)

1. Sign up at [resend.com](https://resend.com/)
2. Verify your domain
3. Get API key
4. Create API route: `/app/api/contact/route.ts`
5. Add RESEND_API_KEY to environment variables

## Backup and Maintenance

### Regular Backups
- GitHub serves as code backup
- Vercel keeps deployment history
- Consider backing up environment variables separately

### Updates
```bash
# Keep dependencies updated
npm update

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Content Updates
- Edit page files in `/app` directory
- Commit and push to trigger automatic deployment
- Preview changes in Vercel deployment previews

## Troubleshooting

### Build Failures
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify TypeScript types are correct

### Form Not Working
- Check environment variables are set in Vercel
- Verify email service credentials
- Check browser console for errors

### SEO Issues
- Verify sitemap is accessible: `/sitemap.xml`
- Check robots.txt: `/robots.txt`
- Use Google Search Console URL Inspection tool

## Support Resources

- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Vercel Support**: Available in dashboard
- **Search Console Help**: [support.google.com/webmasters](https://support.google.com/webmasters)

## Cost Estimate

### Free Tier (Suitable for most small businesses)
- **Vercel**: Free (up to 100GB bandwidth/month)
- **EmailJS**: Free (200 emails/month)
- **Google Services**: Free

### Paid Options (If needed)
- **Vercel Pro**: $20/month (unlimited bandwidth, analytics)
- **Resend**: $20/month (50k emails)
- **Custom Email**: $5-10/month (Google Workspace, Office 365)

---

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Git commands
git add .
git commit -m "Your message"
git push
```

---

**Your website is now live and optimized for Northwest Arkansas commercial cleaning leads! 🎉**

