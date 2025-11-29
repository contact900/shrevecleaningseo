# Shreve Cleaning Website

Professional commercial cleaning services website for Northwest Arkansas, built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Tech Stack**: Built with Next.js 14, React 18, TypeScript, and Tailwind CSS
- **SEO Optimized**: 
  - Dynamic metadata and Open Graph tags
  - JSON-LD structured data (LocalBusiness, Organization, Service schemas)
  - XML sitemap and robots.txt
  - Location-specific keywords targeting Northwest Arkansas
- **Mobile-First Responsive Design**: Optimized for all devices
- **Lead Generation Features**:
  - Floating call button on every page
  - Contact form
  - Detailed quote request form
  - Click-to-call functionality
- **Performance**: Server-side rendering, optimized images, and code splitting
- **Accessibility**: WCAG compliant with semantic HTML

## 📱 Key Pages (21 Total)

- **Home**: Hero section, services overview, testimonials, service areas
- **Services**: Main services page with all offerings
  - Office Cleaning
  - Warehouse Cleaning
  - Church Cleaning
  - Construction Cleanup
- **About Us**: Company story, values, and differentiators
- **Locations** ⭐ NEW: 7 city-specific pages with local SEO
  - Locations hub page
  - Fayetteville (with FAQ schema)
  - Bentonville (with FAQ schema)
  - Rogers (with FAQ schema)
  - Springdale (with FAQ schema)
  - Bella Vista (with FAQ schema)
  - Siloam Springs (with FAQ schema)
- **Blog**: 6 SEO-optimized articles about commercial cleaning in NWA
  - Office cleaning tips for Bentonville
  - Warehouse cleaning frequency guide for Rogers
  - Church cleaning checklist for Springdale
  - Post-construction cleanup guide for NWA
  - Green cleaning solutions for Fayetteville
  - Commercial cleaning costs in NWA ⭐ NEW
- **Testimonials**: Client reviews and success stories
- **Contact**: Contact and quote request forms with business information

## 🎨 Design Features

- **Brand Colors**: Professional blue color scheme
- **Reusable Components**: Modular component library
- **Clean UI**: Modern, professional design with excellent UX
- **Call-to-Action**: Prominent CTAs throughout the site
- **Floating Call Button**: Always-accessible contact option

## 🔧 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file based on `.env.local.example`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📧 Email Configuration

The contact and quote forms are set up to work with email services. Configure your preferred service:

### Option 1: EmailJS (Recommended for simplicity)
1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create an email service and template
3. Add credentials to `.env.local`:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### Option 2: Resend (Recommended for production)
1. Sign up at [resend.com](https://resend.com/)
2. Get your API key
3. Create an API route in `/app/api/contact/route.ts`

### Option 3: SendGrid
1. Sign up at [sendgrid.com](https://sendgrid.com/)
2. Get your API key
3. Integrate with your forms

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy!

The site will be automatically deployed with:
- SSL certificate
- Global CDN
- Automatic scaling
- Preview deployments

### Custom Domain Setup

1. Add your custom domain in Vercel dashboard
2. Update DNS records as instructed
3. Update the domain in:
   - `app/sitemap.ts`
   - `lib/schema.ts`
   - Any hardcoded URLs

## 🔍 SEO Checklist

- ✅ Optimized meta titles and descriptions
- ✅ Structured data (JSON-LD)
- ✅ XML sitemap
- ✅ Robots.txt
- ✅ Location-specific keywords
- ✅ Mobile-friendly design
- ✅ Fast page load times
- ✅ Semantic HTML
- ✅ Alt tags on images

### Post-Launch SEO Tasks

1. **Google Search Console**:
   - Add and verify your website
   - Submit sitemap
   - Monitor search performance

2. **Google Business Profile**:
   - Create/claim business listing
   - Add photos and services
   - Encourage customer reviews

3. **Local Directories**:
   - Yelp
   - Yellow Pages
   - BBB
   - Local NWA directories

4. **Analytics**:
   - Set up Google Analytics 4
   - Configure conversion tracking
   - Monitor user behavior

## 📞 Contact Information

Update the following places when contact info changes:
- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`
- `components/ui/FloatingCallButton.tsx`
- `app/contact/page.tsx`
- `lib/schema.ts`
- `.env.local`

## 🎯 Target Keywords

Primary keywords already implemented:
- Commercial cleaning Northwest Arkansas
- Office cleaning Fayetteville
- Warehouse cleaning Bentonville
- Commercial janitorial services Rogers
- Church cleaning Springdale
- Construction cleanup NWA

## 📝 Content Updates

To add blog posts or new service pages:
1. Create new page in `/app/blog/[slug]/page.tsx` or `/app/services/[service]/page.tsx`
2. Add route to sitemap in `app/sitemap.ts`
3. Update navigation in `components/layout/Header.tsx` if needed

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Fonts**: Inter (Google Fonts)
- **Deployment**: Vercel (recommended)

## 📄 License

© 2024 Shreve Cleaning. All rights reserved.

## 🤝 Support

For technical support or questions about the website:
- Review the documentation above
- Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Check Tailwind CSS documentation: [tailwindcss.com/docs](https://tailwindcss.com/docs)

---

Built with ❤️ for Northwest Arkansas businesses

