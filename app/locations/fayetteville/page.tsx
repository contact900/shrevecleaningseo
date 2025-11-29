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
  title: 'Commercial Cleaning Services in Fayetteville, AR | Shreve Cleaning',
  description: 'Professional commercial cleaning services in Fayetteville, Arkansas. Office cleaning, janitorial services, and facility maintenance for businesses in Fayetteville. Call (479) 445-3613.',
  keywords: ['commercial cleaning Fayetteville', 'office cleaning Fayetteville AR', 'janitorial services Fayetteville', 'Fayetteville commercial cleaners', 'cleaning services Fayetteville Arkansas'],
};

const faqs: FAQItem[] = [
  {
    question: 'Do you provide commercial cleaning services in downtown Fayetteville?',
    answer: 'Yes! We proudly serve all areas of Fayetteville including downtown, the University of Arkansas area, the medical district, and all surrounding neighborhoods and business parks.',
  },
  {
    question: 'What types of businesses do you clean in Fayetteville?',
    answer: 'We clean all types of commercial facilities in Fayetteville including offices, medical facilities, retail spaces, restaurants, churches, schools, gyms, and more. Our services are customized to meet the specific needs of your business.',
  },
  {
    question: 'How much does commercial cleaning cost in Fayetteville?',
    answer: 'Costs vary based on your facility size, cleaning frequency, and specific needs. We offer free quotes and can create a customized cleaning plan that fits your budget. Contact us at (479) 445-3613 for a free estimate.',
  },
  {
    question: 'Are you insured and bonded in Fayetteville, AR?',
    answer: 'Yes, Shreve Cleaning is fully insured and bonded. All our staff members are background-checked and trained in professional cleaning techniques, giving you complete peace of mind.',
  },
  {
    question: 'Can you clean our Fayetteville office after hours?',
    answer: 'Absolutely! We offer flexible scheduling including after-hours, evening, weekend, and early morning cleaning to minimize disruption to your Fayetteville business operations.',
  },
];

const fayettevilleSchema = {
  ...localBusinessSchema,
  name: 'Shreve Cleaning - Fayetteville',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Fayetteville',
    addressRegion: 'AR',
    postalCode: '72701',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 36.0822,
    longitude: -94.1719,
  },
  areaServed: {
    '@type': 'City',
    name: 'Fayetteville',
    '@id': 'https://en.wikipedia.org/wiki/Fayetteville,_Arkansas',
  },
};

export default function FayettevillePage() {
  return (
    <>
      <SchemaMarkup schema={[fayettevilleSchema, faqSchema(faqs)]} />
      
      <div className="pt-24">
        <Breadcrumbs items={[
          { name: 'Locations', href: '/locations' },
          { name: 'Fayetteville', href: '/locations/fayetteville' },
        ]} />

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <FaMapMarkerAlt className="text-3xl" />
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  Fayetteville, AR
                </h1>
              </div>
              <p className="text-xl md:text-2xl text-primary-100 mb-8">
                Professional Commercial Cleaning Services in Fayetteville, Arkansas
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

        {/* About Fayetteville Services */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                title="Commercial Cleaning Services in Fayetteville"
                className="mb-12"
              />
              <div className="space-y-6 text-lg text-gray-700">
                <p>
                  As Fayetteville's trusted commercial cleaning service, Shreve Cleaning provides comprehensive 
                  cleaning solutions for businesses throughout the city. From the bustling downtown square to the 
                  University of Arkansas campus area, we understand the unique cleaning needs of Fayetteville's 
                  diverse business community.
                </p>
                <p>
                  Whether you operate an office near Dickson Street, a medical facility in the expanding healthcare 
                  district, or a retail space at one of Fayetteville's shopping centers, our experienced team delivers 
                  reliable, professional cleaning services tailored to your specific needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas in Fayetteville */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <SectionHeading
              title="Areas We Serve in Fayetteville"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                'Downtown Fayetteville',
                'University of Arkansas Area',
                'Dickson Street District',
                'Millsap Mountain',
                'Medical District',
                'Fayetteville Town Center',
                'Northwest Fayetteville',
                'South Fayetteville',
                'West Fayetteville',
                'Shopping Districts',
                'Business Parks',
                'Industrial Areas',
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
                title="Our Fayetteville Commercial Cleaning Services"
                className="mb-12"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Office Cleaning', desc: 'Keep your Fayetteville office spotless and professional' },
                  { title: 'Medical Facility Cleaning', desc: 'Specialized cleaning for healthcare facilities' },
                  { title: 'Retail Cleaning', desc: 'Maintain inviting retail spaces for customers' },
                  { title: 'Restaurant Cleaning', desc: 'Health department compliant restaurant cleaning' },
                  { title: 'Church Cleaning', desc: 'Respectful cleaning for religious facilities' },
                  { title: 'University Facilities', desc: 'Cleaning services for campus buildings' },
                  { title: 'Gym & Fitness Centers', desc: 'Sanitization for health and fitness facilities' },
                  { title: 'Property Management', desc: 'Common area cleaning for commercial properties' },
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

        {/* Why Choose Us for Fayetteville */}
        <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                title="Why Fayetteville Businesses Choose Shreve Cleaning"
                className="mb-12"
              />
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Local Expertise</h3>
                  <p className="text-gray-700">
                    We understand Fayetteville's business environment, from the seasonal demands of the university 
                    calendar to the unique needs of downtown businesses. Our local knowledge ensures we provide 
                    cleaning services that work for your specific situation.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Flexible Scheduling</h3>
                  <p className="text-gray-700">
                    Whether you need daily cleaning for a busy office, weekly maintenance for a retail space, or 
                    special event cleaning, we work around your schedule. Our 24/7 availability means we can clean 
                    when it's most convenient for your Fayetteville business.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Eco-Friendly Practices</h3>
                  <p className="text-gray-700">
                    Fayetteville values sustainability, and so do we. We use eco-friendly cleaning products and 
                    sustainable practices that protect both your employees and the beautiful Ozarks environment.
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
                subtitle="Common questions about our Fayetteville commercial cleaning services"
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
              Ready for Professional Cleaning in Fayetteville?
            </h2>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Get a free quote for commercial cleaning services in Fayetteville, Arkansas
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

