import type { Metadata } from 'next';
import { Phone, CheckCircle, Factory, Shield, Cog } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Manufacturing & Industrial Cleaning Services NWA | Warehouse Cleaning Arkansas',
  description: 'Professional manufacturing and industrial facility cleaning in Northwest Arkansas. Warehouses, factories, and industrial cleaning services in Rogers, Springdale, Bentonville.',
  keywords: 'manufacturing cleaning NWA, industrial cleaning Arkansas, warehouse cleaning Rogers, factory cleaning Springdale, industrial facility cleaning Bentonville',
};

const facilities = [
  'Warehouses & Distribution Centers',
  'Manufacturing Plants',
  'Production Facilities',
  'Food Processing Plants',
  'Assembly Operations',
  'Industrial Parks',
  'Cold Storage Facilities',
  'Logistics Centers',
  'Automotive Facilities',
  'Light & Heavy Manufacturing',
];

const faqs = [
  {
    question: 'Can you handle large-scale warehouse and industrial facilities?',
    answer: 'Yes! We have experience with facilities of all sizes, from small manufacturing spaces to massive distribution centers. Our teams use commercial-grade equipment designed for large-scale industrial cleaning, including ride-on sweepers and scrubbers for efficiency.'
  },
  {
    question: 'Do you understand OSHA safety requirements for industrial cleaning?',
    answer: 'Absolutely. Our staff are trained in OSHA standards relevant to industrial environments, including slip/fall prevention, fire safety, chemical handling, and general workplace safety. We maintain clean facilities that help you meet OSHA compliance requirements.'
  },
  {
    question: 'Can you work around 24/7 operations?',
    answer: 'Yes! Many manufacturing and warehouse facilities operate around the clock. We can schedule cleaning during shift changes, weekends, slower periods, or coordinate with your production schedule to minimize any impact on operations.'
  },
];

export default function ManufacturingPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-accent-600 to-accent-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs 
            items={[
              { label: 'Industries', href: '/industries' },
              { label: 'Manufacturing', href: '/industries/manufacturing' }
            ]}
          />
          <div className="max-w-3xl mt-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Manufacturing & Industrial Cleaning
            </h1>
            <p className="text-xl mb-8 text-accent-100">
              Safety-focused cleaning for Northwest Arkansas manufacturing and industrial facilities. 
              Warehouses, factories, and production facilities—OSHA-compliant and worker-safe.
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
          <SectionHeading title="Why Industrial Facilities Need Specialized Cleaning" />
          <div className="grid lg:grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 text-accent-600 rounded-full mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Worker Safety</h3>
              <p className="text-neutral-600">Clean facilities prevent slips, falls, and injuries. OSHA compliance protects workers and reduces liability.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 text-accent-600 rounded-full mb-4">
                <Cog className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Equipment Protection</h3>
              <p className="text-neutral-600">Dust and debris damage machinery. Professional cleaning extends equipment life and prevents downtime.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 text-accent-600 rounded-full mb-4">
                <Factory className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Productivity</h3>
              <p className="text-neutral-600">Clean, organized facilities improve worker efficiency, morale, and overall operational productivity.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Industrial Facilities We Serve" subtitle="Specialized cleaning for every industrial environment" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {facilities.map((facility, index) => (
              <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Related Services</h2>
            <p className="text-neutral-700 mb-6">Explore our specialized industrial facility cleaning services:</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services/warehouse-cleaning" className="text-accent-600 hover:text-accent-700 font-semibold hover:underline">
                Warehouse Cleaning →
              </Link>
              <Link href="/services/construction-cleanup" className="text-accent-600 hover:text-accent-700 font-semibold hover:underline">
                Construction Cleanup →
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

      <section className="py-16 bg-accent-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Industrial Cleaning for NWA Facilities</h2>
          <p className="text-xl mb-8 text-accent-100">OSHA-compliant, safety-focused cleaning throughout Northwest Arkansas.</p>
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

