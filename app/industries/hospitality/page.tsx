import type { Metadata } from 'next';
import { Phone, CheckCircle, Hotel, Utensils, Star } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Hospitality Cleaning Services NWA | Hotel & Restaurant Cleaning Arkansas',
  description: 'Professional hospitality and food service cleaning in Northwest Arkansas. Hotels, restaurants, event venues, and hospitality facility cleaning in Fayetteville, Bentonville, Rogers.',
  keywords: 'hospitality cleaning NWA, hotel cleaning Arkansas, restaurant cleaning Fayetteville, food service cleaning Bentonville, hospitality facility cleaning Rogers',
};

const facilities = [
  'Hotels & Lodging',
  'Restaurants & Cafes',
  'Bars & Brewpubs',
  'Event Venues & Banquet Halls',
  'Conference Centers',
  'Bed & Breakfasts',
  'Country Clubs',
  'Catering Facilities',
  'Entertainment Venues',
  'Tourism & Visitor Centers',
];

const faqs = [
  {
    question: 'Do you use food-safe cleaning products in restaurants?',
    answer: 'Yes, all products used in food preparation and dining areas are NSF-certified and safe for food service environments. We follow strict food safety protocols to ensure no contamination risk.'
  },
  {
    question: 'Can you handle high-turnover hotel room cleaning?',
    answer: 'Absolutely. We have experience with hospitality turnover cleaning and can provide rapid, thorough cleaning for check-out/check-in cycles. Our teams work efficiently to maximize room availability.'
  },
  {
    question: 'What about event venue cleaning on tight schedules?',
    answer: 'We excel at quick turnarounds. Whether you need pre-event setup cleaning, post-event cleanup, or rapid turnaround between multiple events in one day, we can accommodate your schedule and ensure your venue is always guest-ready.'
  },
];

export default function HospitalityPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs 
            items={[
              { label: 'Industries', href: '/industries' },
              { label: 'Hospitality', href: '/industries/hospitality' }
            ]}
          />
          <div className="max-w-3xl mt-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Hospitality & Food Service Cleaning
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Health-code compliant cleaning for Northwest Arkansas hospitality and food service businesses. 
              Hotels, restaurants, event venues, and more—always guest-ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="tel:479-445-3613" variant="secondary" size="lg" className="inline-flex items-center justify-center">
                <Phone className="mr-2 h-5 w-5" />
                Call (479) 445-3613
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
                Request Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why Hospitality Facilities Need Specialized Cleaning" />
          <div className="grid lg:grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Guest Experience</h3>
              <p className="text-neutral-600">Cleanliness is the #1 factor in online reviews. First impressions and guest satisfaction depend on it.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Utensils className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Health Code Compliance</h3>
              <p className="text-neutral-600">Food service areas require health department standards and food-safe sanitization practices.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Hotel className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Turnover Speed</h3>
              <p className="text-neutral-600">Fast, efficient cleaning that maximizes room availability and event scheduling capacity.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Hospitality Facilities We Serve" subtitle="Specialized cleaning for every guest environment" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {facilities.map((facility, index) => (
              <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Related Services</h2>
            <p className="text-neutral-700 mb-6">Explore our specialized hospitality facility cleaning services:</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services/restaurant-cleaning" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
                Restaurant Cleaning →
              </Link>
              <Link href="/services/retail-store-cleaning" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
                Retail Cleaning →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Frequently Asked Questions" />
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Hospitality Cleaning for NWA Businesses</h2>
          <p className="text-xl mb-8 text-primary-100">Health-code compliant, guest-focused cleaning throughout Northwest Arkansas.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="tel:479-445-3613" variant="secondary" size="lg" className="inline-flex items-center justify-center">
              <Phone className="mr-2 h-5 w-5" />
              Call (479) 445-3613
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              Get Free Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

