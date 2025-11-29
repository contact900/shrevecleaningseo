import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactForm from '@/components/forms/ContactForm';
import QuoteForm from '@/components/forms/QuoteForm';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Contact Shreve Cleaning - Get a Free Quote | Northwest Arkansas',
  description: 'Contact Shreve Cleaning for commercial cleaning services in Northwest Arkansas. Call (479) 445-3613 or request a free quote online. Serving Fayetteville, Bentonville, Rogers, and Springdale.',
  keywords: ['contact Shreve Cleaning', 'commercial cleaning quote NWA', 'cleaning services contact Northwest Arkansas', 'free cleaning estimate Fayetteville'],
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              Ready to experience professional commercial cleaning? Contact us today for a free consultation and quote
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">Call Us</h3>
              <a href="tel:4794453613" className="text-primary-600 hover:underline text-lg">
                (479) 445-3613
              </a>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">Email Us</h3>
              <a href="mailto:contact@shrevecleaning.com" className="text-primary-600 hover:underline">
                contact@shrevecleaning.com
              </a>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">Service Area</h3>
              <p className="text-gray-600">Northwest Arkansas</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">Availability</h3>
              <p className="text-gray-600">24/7 Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Forms Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <SectionHeading
                title="Send Us a Message"
                subtitle="Have a question? We're here to help"
                centered={false}
                className="mb-8"
              />
              <ContactForm />
            </div>

            {/* Quote Form */}
            <div>
              <SectionHeading
                title="Request a Free Quote"
                subtitle="Get a customized cleaning plan for your business"
                centered={false}
                className="mb-8"
              />
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <SectionHeading
            title="We Serve All of Northwest Arkansas"
            className="mb-12"
          />
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'Fayetteville, AR',
                'Bentonville, AR',
                'Rogers, AR',
                'Springdale, AR',
                'Bella Vista, AR',
                'Siloam Springs, AR',
                'Lowell, AR',
                'Pea Ridge, AR',
                'Centerton, AR',
              ].map((city) => (
                <div key={city} className="bg-white rounded-lg p-4 text-center shadow-md">
                  <span className="font-semibold text-gray-900">{city}</span>
                </div>
              ))}
            </div>
            <p className="text-center mt-8 text-gray-600 text-lg">
              Don't see your location? We serve the entire Northwest Arkansas region. Call us at{' '}
              <a href="tel:4794453613" className="text-primary-600 hover:underline font-semibold">
                (479) 445-3613
              </a>{' '}
              to confirm service availability.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prefer to Talk Directly?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Give us a call and speak with our team about your commercial cleaning needs
          </p>
          <a
            href="tel:4794453613"
            className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
          >
            <FaPhone />
            <span>Call (479) 445-3613 Now</span>
          </a>
        </div>
      </section>
    </div>
  );
}

