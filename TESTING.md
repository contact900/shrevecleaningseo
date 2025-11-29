# Testing Checklist - Shreve Cleaning Website

## ✅ Responsiveness Testing

### Mobile (320px - 767px)
- [ ] All pages load correctly
- [ ] Navigation menu hamburger works
- [ ] Text is readable without zooming
- [ ] Images scale properly
- [ ] Floating call button doesn't overlap content
- [ ] Forms are usable
- [ ] Click-to-call links work
- [ ] No horizontal scrolling

### Tablet (768px - 1023px)
- [ ] Layout adapts properly
- [ ] Navigation displays correctly
- [ ] Cards and grids stack appropriately
- [ ] Images maintain aspect ratios
- [ ] Touch targets are adequate (44px minimum)

### Desktop (1024px+)
- [ ] Full navigation displays
- [ ] Content is centered and readable
- [ ] Maximum width containers work
- [ ] Hover states function
- [ ] Multi-column layouts display correctly

### Devices to Test
- [ ] iPhone SE (375px)
- [ ] iPhone 12/13/14 (390px)
- [ ] iPhone Pro Max (428px)
- [ ] iPad (768px)
- [ ] iPad Pro (1024px)
- [ ] Desktop 1920px
- [ ] Desktop 2560px

## ✅ Browser Compatibility

### Desktop Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Safari iOS
- [ ] Chrome Android
- [ ] Samsung Internet

## ✅ Functionality Testing

### Navigation
- [ ] Logo links to home page
- [ ] All menu items navigate correctly
- [ ] Mobile menu opens/closes
- [ ] Active page is highlighted
- [ ] Smooth scrolling works (if implemented)
- [ ] Sticky navigation functions

### Call-to-Action Elements
- [ ] Header call button works
- [ ] Floating call button is visible on all pages
- [ ] Floating call button opens dialer on mobile
- [ ] All "Call Now" buttons have correct phone number
- [ ] All "Get Quote" buttons navigate to contact page

### Forms

#### Contact Form
- [ ] All fields are required where specified
- [ ] Email validation works
- [ ] Phone number accepts various formats
- [ ] Service type dropdown displays options
- [ ] Submit button becomes disabled during submission
- [ ] Success message displays after submission
- [ ] Error message displays on failure
- [ ] Form resets after successful submission
- [ ] Form data is sent correctly

#### Quote Request Form
- [ ] All required fields enforce validation
- [ ] Business type dropdown works
- [ ] Frequency dropdown works
- [ ] Checkboxes for services work
- [ ] Radio buttons for contact preference work
- [ ] Submit button state changes appropriately
- [ ] Success/error messages display
- [ ] Form resets after submission
- [ ] All data is captured correctly

### Links
- [ ] All internal links work
- [ ] Service page links navigate correctly
- [ ] Footer links function
- [ ] Email links open mail client
- [ ] Phone links open dialer on mobile
- [ ] Social media links work (when added)
- [ ] External links open in new tab (if applicable)

## ✅ Performance Testing

### Core Web Vitals
Run tests at [pagespeed.web.dev](https://pagespeed.web.dev):

#### Mobile
- [ ] LCP (Largest Contentful Paint) < 2.5s
- [ ] FID (First Input Delay) < 100ms
- [ ] CLS (Cumulative Layout Shift) < 0.1
- [ ] Performance Score > 90
- [ ] Accessibility Score > 90
- [ ] Best Practices Score > 90
- [ ] SEO Score = 100

#### Desktop
- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] Performance Score > 90
- [ ] Accessibility Score > 90
- [ ] Best Practices Score > 90
- [ ] SEO Score = 100

### Lighthouse Audit
Run in Chrome DevTools (Incognito mode):
- [ ] Performance: Green (90-100)
- [ ] Accessibility: Green (90-100)
- [ ] Best Practices: Green (90-100)
- [ ] SEO: Green (100)

### Load Time Testing
- [ ] Home page loads < 3 seconds
- [ ] Service pages load < 3 seconds
- [ ] Contact page loads < 3 seconds
- [ ] Images load progressively
- [ ] No layout shifts during load

## ✅ SEO Testing

### Technical SEO
- [ ] All pages have unique titles
- [ ] All pages have meta descriptions
- [ ] Meta descriptions are 150-160 characters
- [ ] Titles include target keywords
- [ ] H1 tags are present and unique on each page
- [ ] Proper heading hierarchy (H1 → H2 → H3)
- [ ] All images have alt text
- [ ] Sitemap.xml is accessible at /sitemap.xml
- [ ] Robots.txt is accessible at /robots.txt
- [ ] Schema markup is present (check with Rich Results Test)
- [ ] Open Graph tags are present
- [ ] Canonical URLs are set correctly

### Local SEO
- [ ] Location keywords in titles
- [ ] Location keywords in content
- [ ] Location keywords in meta descriptions
- [ ] Service areas clearly listed
- [ ] NAP (Name, Address, Phone) consistency
- [ ] LocalBusiness schema includes all cities
- [ ] Service-specific pages target local keywords

### Content SEO
- [ ] Target keywords appear naturally
- [ ] Content is unique (not duplicated)
- [ ] Internal linking between pages
- [ ] Relevant keywords in URLs
- [ ] Content length adequate (500+ words on main pages)

### Validation Tools
- [ ] [Rich Results Test](https://search.google.com/test/rich-results)
- [ ] [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [ ] [Schema Markup Validator](https://validator.schema.org/)
- [ ] [HTML Validator](https://validator.w3.org/)

## ✅ Accessibility (WCAG 2.1 AA)

### Keyboard Navigation
- [ ] Tab through all interactive elements
- [ ] Focus indicators are visible
- [ ] Skip to main content link (if implemented)
- [ ] Forms are keyboard accessible
- [ ] Dropdowns work with keyboard
- [ ] Modal/Menu can be closed with Escape

### Screen Reader Testing
Test with NVDA (Windows) or VoiceOver (Mac):
- [ ] Page landmarks are announced
- [ ] Images have appropriate alt text
- [ ] Links have descriptive text
- [ ] Form labels are associated
- [ ] Error messages are announced
- [ ] Button purposes are clear

### Visual Accessibility
- [ ] Color contrast ratio ≥ 4.5:1 for text
- [ ] Color contrast ratio ≥ 3:1 for large text
- [ ] Content readable without color alone
- [ ] Text can be resized to 200% without breaking
- [ ] No content is conveyed by color alone

### Semantic HTML
- [ ] Proper heading structure
- [ ] Lists use <ul>/<ol>
- [ ] Forms use <form> and proper inputs
- [ ] Buttons use <button>
- [ ] Links use <a>
- [ ] Landmarks (<header>, <nav>, <main>, <footer>)

### Tools
- [ ] [WAVE Browser Extension](https://wave.webaim.org/extension/)
- [ ] Chrome DevTools Lighthouse Accessibility audit
- [ ] [axe DevTools](https://www.deque.com/axe/devtools/)
- [ ] Manual keyboard testing

## ✅ Cross-Page Consistency

### Visual Consistency
- [ ] Same header on all pages
- [ ] Same footer on all pages
- [ ] Consistent color scheme
- [ ] Consistent typography
- [ ] Consistent button styles
- [ ] Consistent spacing

### Content Consistency
- [ ] Phone number same everywhere: (479) 445-3613
- [ ] Business name consistent: Shreve Cleaning
- [ ] Service areas match across pages
- [ ] Messaging is consistent

## ✅ Error Handling

### Form Errors
- [ ] Required field validation displays
- [ ] Email format validation works
- [ ] Error messages are helpful
- [ ] Errors clear when corrected

### Page Errors
- [ ] 404 page exists and is helpful (create if needed)
- [ ] Broken links are fixed
- [ ] Images don't break with 404

## ✅ Analytics & Tracking

### Setup Verification (Post-Deployment)
- [ ] Google Analytics tracking code present
- [ ] GA tracking works (check real-time reports)
- [ ] Form submissions tracked as events
- [ ] Phone clicks tracked as events
- [ ] Page views recorded

## ✅ Security

### Basic Security
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] No sensitive data in client-side code
- [ ] Environment variables used for secrets
- [ ] No API keys in public code
- [ ] Forms have CSRF protection (if applicable)

## ✅ Final Pre-Launch Checks

### Content
- [ ] All placeholder text replaced
- [ ] Spelling and grammar checked
- [ ] Contact information correct
- [ ] Legal pages present (if needed: Privacy, Terms)
- [ ] Copyright year correct in footer

### Testing Summary
- [ ] All critical issues resolved
- [ ] Mobile experience excellent
- [ ] Desktop experience excellent
- [ ] Forms functional
- [ ] SEO optimized
- [ ] Performance optimized
- [ ] Accessibility standards met

---

## Testing Tools Quick Links

### Performance
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### SEO
- [Google Search Console](https://search.google.com/search-console)
- [Rich Results Test](https://search.google.com/test/rich-results)
- [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [Schema Validator](https://validator.schema.org/)

### Accessibility
- [WAVE](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Validation
- [W3C HTML Validator](https://validator.w3.org/)
- [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)

### Responsive Design
- Chrome DevTools Device Mode
- [Responsinator](http://www.responsinator.com/)
- [BrowserStack](https://www.browserstack.com/) (paid, for real device testing)

---

**When all checkboxes are complete, your site is ready for launch! 🚀**

