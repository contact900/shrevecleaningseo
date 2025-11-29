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
  title: 'Commercial Cleaning Services in Bentonville, AR | Office & Corporate Cleaning',
  description: 'Professional commercial cleaning for Bentonville businesses, corporate offices, and retail spaces. Trusted by major corporations in Bentonville, AR. Call (479) 445-3613 for a free quote.',
  keywords: ['commercial cleaning Bentonville', 'office cleaning Bentonville AR', 'corporate cleaning Bentonville', 'warehouse cleaning Bentonville', 'Bentonville janitorial services'],
};

const faqs: FAQItem[] = [
  {
    question: 'Do you clean corporate headquarters in Bentonville?',
    answer: 'Yes! We specialize in cleaning large corporate facilities in Bentonville, including multi-building campuses, executive offices, and distribution centers. We understand the high standards required by Fortune 500 companies.',
  },
  {
    question: 'Can you handle cleaning for Bentonville retail spaces?',
    answer: 'Absolutely. We provide specialized retail cleaning services for stores, shopping centers, and retail facilities throughout Bentonville, ensuring your space is always customer-ready.',
  },
  {
    question: 'What's the typical cost for office cleaning in Bentonville?',
    answer: 'Cleaning costs depend on your office size, cleaning frequency, and specific requirements. Bentonville office cleaning typically ranges from daily service for large corporate offices to weekly maintenance for smaller spaces. Contact us for a customized quote.',
  },
  {
    question: 'Do you provide cleaning services for the Bentonville downtown square area?',
    answer: 'Yes, we serve all areas of Bentonville including the historic downtown square, surrounding business districts, and all major commercial areas throughout the city.',
  },
  {
    question: 'Can you accommodate 24/7 cleaning schedules for Bentonville businesses?',
    answer: 'Yes, we offer round-the-clock cleaning services to accommodate any business schedule in Bentonville, including overnight shifts, weekend service, and flexible timing for high-security facilities.',
  },
];

const bentonvilleSchema = {
  ...localBusinessSchema,
  name: 'Shreve Cleaning - Bentonville',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bentonville',
    addressRegion: 'AR',
    postalCode: '72712',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 36.3729,
    longitude: -94.2088,
  },
  areaServed: {
    '@type': 'City',
    name: 'Bentonville',
    '@id': 'https://en.wikipedia.org/wiki/Bentonville,_Arkansas',
  },
};

export default function BentonvillePage() {
  return (
    <>
      <SchemaMarkup schema={[bentonvilleSchema, faqSchema(faqs)]} />
      
      <div className="pt-24">
        <Breadcrumbs items={[
          { name: 'Locations', href: '/locations' },
          { name: 'Bentonville', href: '/locations/bentonville' },
        ]} />

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <FaMapMarkerAlt className="text-3xl" />
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  Bentonville, AR
                </h1>
              </div>
              <p className="text-xl md:text-2xl text-primary-100 mb-8">
                Corporate & Commercial Cleaning Excellence in Bentonville, Arkansas
              </p>
              <a
                href="tel:4794453613"
                className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
              >
                <FaPhone />
                <span>Call (479) 445-3613</span>
              </a>
            </div>
          </div>
        </section>

        {/* About Bentonville Services */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                title="Commercial Cleaning Services in Bentonville"
                className="mb-12"
              />
              <div className="space-y-6 text-lg text-gray-700">
                <p>
                  Bentonville, home to major corporate headquarters and a thriving business community, demands the highest 
                  standards of commercial cleaning. Shreve Cleaning delivers the professional, reliable service that 
                  Bentonville's corporate environment requires.
                </p>
                <p>
                  From Fortune 500 office campuses to local retail establishments on the historic downtown square, we 
                  provide customized cleaning solutions that meet the elevated expectations of Bentonville businesses. 
                  Our team understands that in Bentonville's competitive business landscape, a pristine facility isn't 
                  just nice to have—it's essential.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas in Bentonville */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <SectionHeading
              title="Areas We Serve in Bentonville"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                'Downtown Square',
                'Corporate Campuses',
                'Business Parks',
                '8th Street Market Area',
                'J Street District',
                'Retail Centers',
                'Distribution Centers',
                'Medical District',
                'Southwest Bentonville',
                'North Bentonville',
                'Commercial Corridors',
                'Tech Business Parks',
              ].map((area) => (
                <div key={area} className="flex items-start space-x-3">
                  <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Offered */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                title="Our Bentonville Commercial Cleaning Services"
                className="mb-12"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Corporate Office Cleaning', desc: 'Professional cleaning for multi-building corporate campuses' },
                  { title: 'Executive Office Suites', desc: 'Premium cleaning for C-level and executive spaces' },
                  { title: 'Retail Space Cleaning', desc: 'Customer-ready cleaning for retail establishments' },
                  { title: 'Warehouse & Distribution', desc: 'Large-scale facility cleaning and maintenance' },
                  { title: 'Conference Centers', desc: 'Event space cleaning and setup services' },
                  { title: 'Technology Centers', desc: 'Clean room and tech facility cleaning' },
                  { title: 'Showroom Cleaning', desc: 'Pristine display areas for product showcases' },
                  { title: 'Break Room Services', desc: 'Kitchen and cafeteria cleaning and maintenance' },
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

        {/* Why Choose Us for Bentonville */}
        <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                title="Why Bentonville Corporations Trust Shreve Cleaning"
                className="mb-12"
              />
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Corporate-Grade Standards</h3>
                  <p className="text-gray-700">
                    We understand the elevated expectations of Bentonville's corporate environment. Our team is trained 
                    to deliver Fortune 500-level cleaning quality with consistency and attention to detail that major 
                    corporations demand.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Scalable Services</h3>
                  <p className="text-gray-700">
                    Whether you need cleaning for a small office or a multi-building campus, we have the resources and 
                    expertise to scale our services to your needs. As your Bentonville business grows, our services grow 
                    with you.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Security & Discretion</h3>
                  <p className="text-gray-700">
                    Our background-checked, trained staff understands the importance of security and confidentiality in 
                    corporate environments. We maintain strict protocols to protect your sensitive business information 
                    and facilities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                title="Frequently Asked Questions"
                subtitle="Common questions about our Bentonville commercial cleaning services"
                className="mb-12"
              />
              <FAQ items={faqs} />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready for Corporate-Grade Cleaning in Bentonville?
            </h2>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Get a free quote for commercial cleaning services in Bentonville, Arkansas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:4794453613"
                className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
              >
                <FaPhone />
                <span>Call (479) 445-3613</span>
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

