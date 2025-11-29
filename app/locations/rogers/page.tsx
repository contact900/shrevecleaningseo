import React from 'react';
import { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FAQ, { FAQItem } from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema, faqSchema } from '@/lib/schema';
import Button from '@/components/ui/Button';
import { FaPhone, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Commercial Cleaning Services in Rogers, AR | Warehouse & Industrial Cleaning',
  description: 'Professional commercial cleaning for Rogers, AR businesses. Warehouse cleaning, distribution center cleaning, office cleaning, and industrial facility maintenance. Call (479) 445-3613.',
  keywords: ['commercial cleaning Rogers', 'warehouse cleaning Rogers AR', 'industrial cleaning Rogers', 'Rogers janitorial services', 'distribution center cleaning Rogers'],
};

const faqs: FAQItem[] = [
  {
    question: 'Do you provide warehouse cleaning services in Rogers?',
    answer: 'Yes! Rogers is home to many warehouses and distribution centers, and we specialize in large-scale industrial cleaning. We have the equipment and expertise to handle facilities of any size in the Rogers area.',
  },
  {
    question: 'Can you clean our Rogers manufacturing facility?',
    answer: 'Absolutely. We provide specialized industrial cleaning for manufacturing plants, production facilities, and industrial spaces throughout Rogers, following all safety protocols and industry standards.',
  },
  {
    question: 'Do you serve the Pinnacle Hills area in Rogers?',
    answer: 'Yes, we provide commercial cleaning services throughout all areas of Rogers including Pinnacle Hills, historic downtown Rogers, industrial parks, and all business districts.',
  },
  {
    question: 'What's your availability for Rogers businesses?',
    answer: 'We offer 24/7 cleaning services in Rogers to accommodate any schedule, including night shifts for warehouses, weekend service, and flexible timing for all types of businesses.',
  },
];

const rogersSchema = {
  ...localBusinessSchema,
  name: 'Shreve Cleaning - Rogers',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rogers',
    addressRegion: 'AR',
    postalCode: '72756',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 36.3320,
    longitude: -94.1185,
  },
  areaServed: {
    '@type': 'City',
    name: 'Rogers',
    '@id': 'https://en.wikipedia.org/wiki/Rogers,_Arkansas',
  },
};

export default function RogersPage() {
  return (
    <>
      <SchemaMarkup schema={[rogersSchema, faqSchema(faqs)]} />
      
      <div className="pt-24">
        <Breadcrumbs items={[
          { name: 'Locations', href: '/locations' },
          { name: 'Rogers', href: '/locations/rogers' },
        ]} />

        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <FaMapMarkerAlt className="text-3xl" />
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">Rogers, AR</h1>
              </div>
              <p className="text-xl md:text-2xl text-primary-100 mb-8">
                Industrial & Commercial Cleaning Services in Rogers, Arkansas
              </p>
              <a href="tel:4794453613" className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4">
                <FaPhone /><span>Call (479) 445-3613</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading title="Commercial Cleaning Services in Rogers" className="mb-12" />
              <div className="space-y-6 text-lg text-gray-700">
                <p>
                  Rogers, Arkansas is a hub for distribution, warehousing, and logistics in Northwest Arkansas. 
                  Shreve Cleaning provides specialized commercial cleaning services designed for Rogers' unique 
                  industrial and commercial landscape, from large warehouse facilities to downtown office spaces.
                </p>
                <p>
                  Whether you operate a distribution center near I-49, an office in the Pinnacle Hills area, or a 
                  retail space in historic downtown Rogers, our experienced team delivers industrial-strength cleaning 
                  that keeps your Rogers facility operating at peak efficiency.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <SectionHeading title="Areas We Serve in Rogers" className="mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                'Historic Downtown Rogers',
                'Pinnacle Hills',
                'Industrial Parks',
                'Distribution Centers',
                'Business Corridors',
                'Retail Districts',
                'Office Parks',
                'Manufacturing Areas',
                'Northwest Rogers',
                'South Rogers',
                'Commercial Centers',
                'Logistics Facilities',
              ].map((area) => (
                <div key={area} className="flex items-start space-x-3">
                  <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading title="Our Rogers Commercial Cleaning Services" className="mb-12" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Warehouse Cleaning', desc: 'Large-scale warehouse and distribution center cleaning' },
                  { title: 'Industrial Facilities', desc: 'Manufacturing and production facility maintenance' },
                  { title: 'Office Cleaning', desc: 'Professional office cleaning and janitorial services' },
                  { title: 'Retail Cleaning', desc: 'Customer-focused retail space maintenance' },
                  { title: 'Loading Dock Cleaning', desc: 'Dock and receiving area cleaning' },
                  { title: 'Floor Care', desc: 'Industrial floor cleaning, scrubbing, and maintenance' },
                  { title: 'High-Bay Cleaning', desc: 'High-reach cleaning for tall facilities' },
                  { title: '24/7 Service', desc: 'Round-the-clock availability for any shift' },
                ].map((service) => (
                  <div key={service.title} className="card p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
                    <p className="text-gray-600">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading title="FAQ: Rogers Commercial Cleaning" className="mb-12" />
              <FAQ items={faqs} />
            </div>
          </div>
        </section>

        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready for Professional Cleaning in Rogers?
            </h2>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Get a free quote for commercial cleaning services in Rogers, Arkansas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:4794453613" className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4">
                <FaPhone /><span>Call (479) 445-3613</span>
              </a>
              <Button href="/contact" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
                Request a Quote
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

