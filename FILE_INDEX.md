# File Index - Shreve Cleaning Website

## 📁 Complete File Structure

### Root Configuration Files
```
├── package.json              - Dependencies and scripts
├── tsconfig.json            - TypeScript configuration
├── tailwind.config.ts       - Tailwind CSS configuration
├── next.config.mjs          - Next.js configuration
├── postcss.config.mjs       - PostCSS configuration
├── .eslintrc.json           - ESLint rules
└── .env.local               - Environment variables (create from example)
```

### Documentation Files
```
├── README.md                - Main technical documentation
├── QUICK_START.md          - Fast setup guide (START HERE!)
├── DEPLOYMENT.md           - Detailed deployment instructions
├── TESTING.md              - Testing checklist
├── PROJECT_SUMMARY.md      - Complete project overview
└── FILE_INDEX.md           - This file
```

### Pages (app/ directory)
```
app/
├── layout.tsx              - Root layout (header, footer, schema)
├── page.tsx                - Home page
├── globals.css             - Global styles and Tailwind
├── robots.ts               - Robots.txt generation
├── sitemap.ts              - XML sitemap generation
│
├── about/
│   └── page.tsx           - About Us page
│
├── contact/
│   └── page.tsx           - Contact page with forms
│
├── services/
│   ├── page.tsx           - Main services page
│   ├── office-cleaning/
│   │   └── page.tsx       - Office cleaning service
│   ├── warehouse-cleaning/
│   │   └── page.tsx       - Warehouse cleaning service
│   ├── church-cleaning/
│   │   └── page.tsx       - Church cleaning service
│   └── construction-cleanup/
│       └── page.tsx       - Construction cleanup service
│
└── testimonials/
    └── page.tsx           - Testimonials page
```

### Components Structure
```
components/
├── home/                   - Home page components
│   ├── Hero.tsx           - Hero section with CTA
│   ├── ServicesOverview.tsx - Services cards grid
│   ├── WhyChooseUs.tsx    - Features/benefits section
│   ├── ServiceAreas.tsx   - NWA cities coverage
│   ├── Testimonials.tsx   - Client testimonials
│   └── CTASection.tsx     - Call-to-action section
│
├── layout/                 - Global layout components
│   ├── Header.tsx         - Navigation header
│   └── Footer.tsx         - Site footer
│
├── ui/                     - Reusable UI components
│   ├── Button.tsx         - Button component
│   ├── Card.tsx           - Card wrapper component
│   ├── FloatingCallButton.tsx - Floating call button
│   ├── SectionHeading.tsx - Section title component
│   └── ServiceCard.tsx    - Service card component
│
├── forms/                  - Form components
│   ├── ContactForm.tsx    - Contact form
│   └── QuoteForm.tsx      - Quote request form
│
└── seo/                    - SEO components
    └── SchemaMarkup.tsx   - Schema markup renderer
```

### Library Files
```
lib/
└── schema.ts              - JSON-LD schema definitions
    ├── localBusinessSchema
    ├── serviceSchema
    ├── organizationSchema
    └── breadcrumbSchema
```

### Public Assets
```
public/
└── (Place your images, favicon, logo here)
```

---

## 🎯 Key Files to Customize

### Before Launch
1. **`.env.local`** - Add your email service credentials
2. **`app/sitemap.ts`** - Update baseUrl with your domain
3. **`lib/schema.ts`** - Update domain URLs
4. **`components/layout/Footer.tsx`** - Add real social media links
5. **`public/`** - Add your logo and favicon

### Content Updates
- **Home page**: `app/page.tsx` + `components/home/*.tsx`
- **Services**: `app/services/*/page.tsx`
- **About**: `app/about/page.tsx`
- **Contact**: `app/contact/page.tsx`
- **Testimonials**: `app/testimonials/page.tsx`

### Styling Changes
- **Colors**: `tailwind.config.ts` (brand colors)
- **Global styles**: `app/globals.css`
- **Component styles**: Individual component files

---

## 📋 File Purposes Quick Reference

### Pages (What Users See)
| File | Purpose | SEO Keywords |
|------|---------|--------------|
| `app/page.tsx` | Home page | Commercial cleaning NWA |
| `app/services/page.tsx` | Services overview | All service types |
| `app/services/office-cleaning/page.tsx` | Office cleaning | Office cleaning Fayetteville |
| `app/services/warehouse-cleaning/page.tsx` | Warehouse cleaning | Warehouse cleaning Bentonville |
| `app/services/church-cleaning/page.tsx` | Church cleaning | Church cleaning Springdale |
| `app/services/construction-cleanup/page.tsx` | Construction cleanup | Construction cleanup NWA |
| `app/about/page.tsx` | About company | About Shreve Cleaning |
| `app/testimonials/page.tsx` | Client reviews | Reviews testimonials |
| `app/contact/page.tsx` | Contact forms | Contact quote request |

### Components (Building Blocks)
| Component | Used In | Purpose |
|-----------|---------|---------|
| `Header.tsx` | All pages | Navigation bar |
| `Footer.tsx` | All pages | Footer with links |
| `FloatingCallButton.tsx` | All pages | Sticky call button |
| `Hero.tsx` | Home | Main hero section |
| `ServicesOverview.tsx` | Home | Services grid |
| `ContactForm.tsx` | Contact | Simple contact form |
| `QuoteForm.tsx` | Contact | Detailed quote form |
| `Button.tsx` | Throughout | Reusable buttons |
| `ServiceCard.tsx` | Services | Service display cards |

### Configuration (How It Works)
| File | Purpose |
|------|---------|
| `package.json` | Lists all dependencies |
| `tsconfig.json` | TypeScript settings |
| `tailwind.config.ts` | Design system colors |
| `next.config.mjs` | Next.js settings |
| `.env.local` | Private credentials |
| `robots.ts` | Search engine rules |
| `sitemap.ts` | Site map for SEO |

---

## 🔍 Finding Specific Content

### To Update Phone Number
Look in:
- `components/layout/Header.tsx` (line ~39)
- `components/layout/Footer.tsx` (line ~56)
- `components/ui/FloatingCallButton.tsx` (line ~6)
- `lib/schema.ts` (line ~11)
- All service pages (in CTA sections)

### To Update Business Name
Look in:
- `app/layout.tsx` (metadata)
- `components/layout/Header.tsx` (logo)
- `components/layout/Footer.tsx`
- `lib/schema.ts` (all schema objects)

### To Update Service Areas
Look in:
- `components/home/ServiceAreas.tsx`
- `components/layout/Footer.tsx`
- `app/about/page.tsx`
- `lib/schema.ts` (areaServed array)
- All service page content

### To Update Colors
Look in:
- `tailwind.config.ts` (theme.extend.colors)
- `app/globals.css` (CSS variables)

---

## 📝 File Counts

- **Total Pages**: 9 (Home, Services, 4 service pages, About, Testimonials, Contact)
- **Total Components**: 20+
- **Total Documentation**: 6 files
- **Configuration Files**: 6
- **Lines of Code**: ~4,000+

---

## 🚀 Most Important Files

### To Get Started:
1. **`QUICK_START.md`** - Read this first!
2. **`package.json`** - Install dependencies
3. **`.env.local`** - Configure email service

### To Deploy:
1. **`DEPLOYMENT.md`** - Follow deployment steps
2. **`app/sitemap.ts`** - Update domain
3. **`lib/schema.ts`** - Update domain

### To Customize:
1. **`tailwind.config.ts`** - Change colors
2. **`app/globals.css`** - Modify styles
3. **Component files** - Update content

---

## 💡 Pro Tips

**Finding Text to Change:**
- Use your code editor's search (Ctrl+F or Cmd+F)
- Search across all files (Ctrl+Shift+F or Cmd+Shift+F)
- Look in component files for specific sections

**Testing Changes:**
- Run `npm run dev` after any change
- Check browser at http://localhost:3000
- Test on mobile (Chrome DevTools device mode)

**Common Edits:**
- Company info: `lib/schema.ts`
- Contact details: Layout components
- Page content: Individual page.tsx files
- Styling: `tailwind.config.ts` or component files

---

**This index helps you navigate the project. For usage instructions, see `QUICK_START.md`!**

