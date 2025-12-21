# Complete Guide: Deploy Shreve Cleaning Site to shrevecleaning.com

This guide will walk you through every step to get your Next.js website live on shrevecleaning.com, replacing your current Wix site.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- [ ] Your domain `shrevecleaning.com` registered and accessible
- [ ] Access to your domain registrar (where you bought the domain - GoDaddy, Namecheap, etc.)
- [ ] A GitHub account (free) - [github.com/signup](https://github.com/signup)
- [ ] A Vercel account (free) - we'll create this during setup
- [ ] Your website code ready (this folder)

---

## PART 1: Prepare Your Code for Deployment

### Step 1.1: Verify Your Site Works Locally

1. Open terminal/command prompt in your project folder
2. Run:
   ```bash
   npm run build
   ```
3. If you see "Build successful" or similar, you're good to go!
4. If there are errors, fix them first before proceeding

### Step 1.2: Update Domain References

We need to update the site to use `shrevecleaning.com` instead of placeholder URLs.

**Update `app/sitemap.ts`:**
1. Open `app/sitemap.ts`
2. Find the line: `const baseUrl = 'https://shrevecleaning.com';`
3. Make sure it says: `const baseUrl = 'https://shrevecleaning.com';`
4. Save the file

**Update `lib/schema.ts`:**
1. Open `lib/schema.ts`
2. Find all instances of URLs
3. Make sure they all say `https://shrevecleaning.com`
4. Save the file

### Step 1.3: Test Build One More Time

```bash
npm run build
```

Make sure it completes without errors.

---

## PART 2: Push Code to GitHub

### Step 2.1: Initialize Git (if not already done)

Open terminal in your project folder and run:

```bash
git init
```

### Step 2.2: Check Git Configuration

```bash
git config --global user.name "Your Name"
git config --global user.email "contact@shrevecleaning.com"
```

### Step 2.3: Create .gitignore (if needed)

Make sure `.gitignore` exists and includes:
```
node_modules
.next
.env.local
.env*.local
```

### Step 2.4: Stage All Files

```bash
git add .
```

### Step 2.5: Create Initial Commit

```bash
git commit -m "Initial commit - Shreve Cleaning website ready for deployment"
```

### Step 2.6: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon in top right → **"New repository"**
3. Repository name: `shreve-cleaning` (or `shrevecleaning-site`)
4. Description: "Shreve Cleaning commercial cleaning website"
5. Make it **Private** (recommended) or **Public**
6. **DO NOT** check "Initialize with README"
7. Click **"Create repository"**

### Step 2.7: Connect Local Code to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shreve-cleaning.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

Example:
```bash
git remote add origin https://github.com/contact900/shreve-cleaning.git
```

**If you get an error about authentication:**
- GitHub may ask for a Personal Access Token
- Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
- Generate new token with `repo` permissions
- Use the token as your password when pushing

### Step 2.8: Verify Code is on GitHub

1. Go to your GitHub repository page
2. You should see all your files listed
3. If you see files, you're ready for deployment!

---

## PART 3: Deploy to Vercel

### Step 3.1: Sign Up for Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (easiest option)
4. Authorize Vercel to access your GitHub account

### Step 3.2: Import Your Project

1. In Vercel dashboard, click **"Add New..."** → **"Project"**
2. You'll see your GitHub repositories listed
3. Find and click **"Import"** next to your `shreve-cleaning` repository

### Step 3.3: Configure Project Settings

Vercel will auto-detect Next.js. Verify these settings:

- **Framework Preset**: Next.js ✅
- **Root Directory**: `./` (leave as default)
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅
- **Install Command**: `npm install` ✅

**DO NOT change these unless you know what you're doing!**

### Step 3.4: Environment Variables (Skip for Now)

If you're using contact forms with email services, you'll add these later. For now, click **"Deploy"**.

### Step 3.5: Wait for Deployment

1. Vercel will start building your site
2. This takes 2-5 minutes
3. You'll see build progress in real-time
4. When complete, you'll see: **"Congratulations! Your project has been deployed."**

### Step 3.6: Test Your Deployed Site

1. Vercel will give you a URL like: `shreve-cleaning.vercel.app`
2. Click the URL to see your live site
3. Test a few pages to make sure everything works
4. **This is your test site before connecting your domain!**

---

## PART 4: Connect Your Domain (shrevecleaning.com)

### Step 4.1: Add Domain in Vercel

1. In your Vercel project dashboard, go to **"Settings"** tab
2. Click **"Domains"** in the left sidebar
3. In the "Add Domain" field, type: `shrevecleaning.com`
4. Click **"Add"**

### Step 4.2: Vercel Will Show DNS Instructions

Vercel will display DNS records you need to add. You'll see something like:

**Option A: Use A Record (Recommended)**
- Type: `A`
- Name: `@` (or leave blank)
- Value: `76.76.21.21`

**Option B: Use CNAME (Alternative)**
- Type: `CNAME`
- Name: `@` (or `www`)
- Value: `cname.vercel-dns.com`

**IMPORTANT:** Write down or screenshot these values - you'll need them!

### Step 4.3: Access Your Domain Registrar

1. Go to where you registered `shrevecleaning.com`:
   - GoDaddy: [godaddy.com](https://godaddy.com)
   - Namecheap: [namecheap.com](https://namecheap.com)
   - Google Domains: [domains.google.com](https://domains.google.com)
   - Or wherever you bought it

2. Sign in to your account
3. Find **"My Domains"** or **"Domain Management"**
4. Click on `shrevecleaning.com`

### Step 4.4: Remove Wix DNS Records (IMPORTANT!)

**Before adding Vercel records, you MUST remove Wix records:**

1. In your domain settings, find **"DNS Management"** or **"DNS Records"**
2. Look for any records pointing to Wix:
   - Records with `wix` in the name
   - Records with Wix IP addresses
   - CNAME records pointing to Wix
3. **Delete all Wix-related DNS records**
4. This will disconnect your Wix site (that's what we want!)

### Step 4.5: Add Vercel DNS Records

**For Most Registrars (GoDaddy, Namecheap, etc.):**

1. In DNS Management, click **"Add Record"** or **"Add"**
2. Add the A record:
   - **Type**: `A`
   - **Name/Host**: `@` (or leave blank, or `shrevecleaning.com`)
   - **Value/Points to**: `76.76.21.21` (use the IP Vercel gave you)
   - **TTL**: `3600` (or leave default)
   - Click **"Save"** or **"Add Record"**

3. Add the www CNAME (optional but recommended):
   - **Type**: `CNAME`
   - **Name/Host**: `www`
   - **Value/Points to**: `cname.vercel-dns.com` (or what Vercel shows)
   - **TTL**: `3600`
   - Click **"Save"**

**For Google Domains:**
1. Go to DNS settings
2. Under "Custom resource records"
3. Add A record: Name `@`, Type `A`, Data `76.76.21.21`
4. Add CNAME: Name `www`, Type `CNAME`, Data `cname.vercel-dns.com`

**For Cloudflare:**
1. Go to DNS settings
2. Add A record: Name `@`, IPv4 address `76.76.21.21`, Proxy status: DNS only
3. Add CNAME: Name `www`, Target `cname.vercel-dns.com`, Proxy status: DNS only

### Step 4.6: Wait for DNS Propagation

1. DNS changes take 15 minutes to 48 hours (usually 30-60 minutes)
2. You can check status in Vercel dashboard under "Domains"
3. Vercel will show: "Valid Configuration" when ready

**Check DNS Status:**
- Go to [whatsmydns.net](https://www.whatsmydns.net)
- Enter `shrevecleaning.com`
- Check if it shows the Vercel IP address

### Step 4.7: Verify Domain in Vercel

1. Go back to Vercel → Your Project → Settings → Domains
2. You should see `shrevecleaning.com` with a green checkmark ✅
3. If it shows "Invalid Configuration", check your DNS records again

---

## PART 5: Test Before Going Live

### Step 5.1: Test Your Domain

1. Once DNS propagates, visit `shrevecleaning.com` in your browser
2. You should see your new Next.js site (not Wix!)
3. Test these pages:
   - Home page
   - Services page
   - About page
   - Contact page
   - Blog (if you have one)

### Step 5.2: Test on Mobile

1. Open `shrevecleaning.com` on your phone
2. Make sure everything looks good
3. Test the call button
4. Test navigation

### Step 5.3: Test Forms (If You Have Them)

1. Go to Contact page
2. Fill out and submit the form
3. Check if you receive the email
4. If not working, you'll need to set up email service (see Part 6)

---

## PART 6: Final Configuration

### Step 6.1: Update Site URLs (If Needed)

If you see any placeholder URLs, update them:

1. Check `app/sitemap.ts` - should have `https://shrevecleaning.com`
2. Check `lib/schema.ts` - should have `https://shrevecleaning.com`
3. Commit and push any changes:
   ```bash
   git add .
   git commit -m "Update domain to shrevecleaning.com"
   git push
   ```
4. Vercel will automatically redeploy

### Step 6.2: Set Up Contact Forms (Optional)

If your contact forms need to send emails:

**Option 1: EmailJS (Easiest - Free tier available)**
1. Sign up at [emailjs.com](https://emailjs.com)
2. Create email service
3. Get API keys
4. Add to Vercel Environment Variables:
   - Go to Vercel → Project → Settings → Environment Variables
   - Add: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
5. Update your form components to use EmailJS

**Option 2: Resend (Professional)**
1. Sign up at [resend.com](https://resend.com)
2. Verify your domain
3. Get API key
4. Add to Vercel Environment Variables as `RESEND_API_KEY`

### Step 6.3: Force HTTPS (Automatic)

Vercel automatically provides SSL certificates. Your site will be:
- `https://shrevecleaning.com` ✅
- `https://www.shrevecleaning.com` ✅ (if you added www CNAME)

---

## PART 7: Remove/Cancel Wix Site

### Step 7.1: Cancel Wix Subscription (Optional)

1. Log into your Wix account
2. Go to Billing/Subscription
3. Cancel your Wix plan (if you want to save money)
4. **Note:** Your domain is already disconnected, so Wix site won't be accessible anyway

### Step 7.2: Backup Wix Content (If Needed)

If you have content on Wix you want to keep:
1. Export/save any important content
2. Download images you want to reuse
3. Save contact information or testimonials

---

## PART 8: Post-Deployment Checklist

### Immediate (Do Today)

- [ ] Visit `shrevecleaning.com` - site loads correctly
- [ ] Test all navigation links
- [ ] Test on mobile device
- [ ] Test call button (479) 445-3613
- [ ] Check contact form (if set up)
- [ ] Verify all pages load without errors

### SEO Setup (Do This Week)

- [ ] **Google Search Console**
  1. Go to [search.google.com/search-console](https://search.google.com/search-console)
  2. Add property: `shrevecleaning.com`
  3. Verify ownership (DNS TXT record is easiest)
  4. Submit sitemap: `https://shrevecleaning.com/sitemap.xml`

- [ ] **Google Business Profile**
  1. Go to [business.google.com](https://business.google.com)
  2. Create/claim listing for Shreve Cleaning
  3. Update website URL to `https://shrevecleaning.com`
  4. Add business information, photos, hours

- [ ] **Update Local Listings**
  - Update website URL on Yelp, BBB, Yellow Pages, etc.
  - Ensure NAP (Name, Address, Phone) consistency

### Performance Check

- [ ] Run PageSpeed Insights: [pagespeed.web.dev](https://pagespeed.web.dev)
- [ ] Check mobile-friendliness
- [ ] Verify Core Web Vitals are good

---

## Troubleshooting

### Problem: Site Still Shows Wix

**Solution:**
1. Clear your browser cache (Ctrl+Shift+Delete)
2. Try incognito/private browsing mode
3. Check DNS propagation: [whatsmydns.net](https://www.whatsmydns.net)
4. Wait longer (can take up to 48 hours, but usually 30-60 minutes)

### Problem: DNS Not Working

**Solution:**
1. Double-check DNS records match exactly what Vercel shows
2. Make sure you removed all Wix DNS records
3. Wait 30-60 minutes for propagation
4. Contact your domain registrar support if still not working

### Problem: Build Fails on Vercel

**Solution:**
1. Check build logs in Vercel dashboard
2. Look for error messages
3. Test build locally: `npm run build`
4. Fix any errors and push to GitHub again

### Problem: Images Not Showing

**Solution:**
1. Make sure image files are in `public/images/` folders
2. Check file names match exactly (case-sensitive)
3. Restart dev server after adding images
4. Check browser console for 404 errors

---

## Quick Reference Commands

```bash
# Build site locally
npm run build

# Run dev server
npm run dev

# Git commands
git add .
git commit -m "Your message"
git push

# Check git status
git status
```

---

## Support Resources

- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **GitHub Help**: [docs.github.com](https://docs.github.com)

---

## Success! 🎉

Once you complete these steps, your site will be live at:
- **https://shrevecleaning.com**
- **https://www.shrevecleaning.com** (if you added www CNAME)

Your Wix site will be replaced, and you'll have a fast, modern, SEO-optimized website!

---

## Need Help?

If you get stuck at any step:
1. Check the troubleshooting section above
2. Review Vercel's documentation
3. Check your domain registrar's DNS help docs
4. Most issues are DNS-related and resolve within 1-2 hours

**Remember:** DNS changes can take time. Be patient, and your site will be live soon!

