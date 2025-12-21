# Deployment Checklist - shrevecleaning.com

Use this checklist to track your progress deploying to shrevecleaning.com.

## Pre-Deployment

- [ ] Site builds successfully (`npm run build`)
- [ ] All pages tested locally
- [ ] Domain references updated to `shrevecleaning.com`
- [ ] Contact forms tested (if applicable)

## GitHub Setup

- [ ] GitHub account created
- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] Verified files are on GitHub

## Vercel Deployment

- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Build successful on Vercel
- [ ] Test site works at `your-project.vercel.app`

## Domain Configuration

- [ ] Domain added in Vercel (`shrevecleaning.com`)
- [ ] DNS records from Vercel copied
- [ ] Logged into domain registrar
- [ ] **Removed all Wix DNS records**
- [ ] Added Vercel A record (`76.76.21.21`)
- [ ] Added Vercel CNAME for www (optional)
- [ ] Saved DNS changes

## DNS Propagation

- [ ] Waited 30-60 minutes
- [ ] Checked DNS status at [whatsmydns.net](https://www.whatsmydns.net)
- [ ] Vercel shows "Valid Configuration" ✅
- [ ] Domain verified in Vercel dashboard

## Testing

- [ ] `shrevecleaning.com` loads (not Wix!)
- [ ] `www.shrevecleaning.com` works (if configured)
- [ ] HTTPS works (https://shrevecleaning.com)
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Mobile site tested
- [ ] Call button works
- [ ] Forms work (if applicable)

## Post-Deployment

- [ ] Google Search Console set up
- [ ] Sitemap submitted to Google
- [ ] Google Business Profile updated
- [ ] Old Wix subscription cancelled (optional)
- [ ] Local listings updated with new URL

## Notes

Date Started: _______________
Date Completed: _______________
Issues Encountered: _______________

---

**For detailed instructions, see: `DEPLOY_TO_SHREVECLEANING.md`**

