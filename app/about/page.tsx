import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { FaShieldAlt, FaUsers, FaAward, FaLeaf, FaPhone } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'About Shreve Cleaning - Commercial Cleaning Services Northwest Arkansas',
  description: 'Learn about Shreve Cleaning, Northwest Arkansas\' trusted commercial cleaning company. Over 15 years of professional cleaning services in Fayetteville, Bentonville, Rogers, and Springdale.',
  keywords: ['about Shreve Cleaning', 'commercial cleaning company NWA', 'Northwest Arkansas cleaning services', 'professional cleaners Fayetteville'],
};

const values = [
  {
    icon: FaShieldAlt,
    title: 'Integrity',
    description: 'We build trust through honest communication, reliable service, and ethical business practices.',
  },
  {
    icon: FaUsers,
    title: 'Customer Focus',
    description: 'Your satisfaction is our priority. We listen to your needs and deliver customized cleaning solutions.',
  },
  {
    icon: FaAward,
    title: 'Excellence',
    description: 'We maintain the highest standards of quality in every job, every time.',
  },
  {
    icon: FaLeaf,
    title: 'Sustainability',
    description: 'We use eco-friendly products and practices to protect the environment and your health.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About Shreve Cleaning
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              Northwest Arkansas' trusted partner for professional commercial cleaning services
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Our Story"
              className="mb-12"
            />
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                For over 15 years, Shreve Cleaning has been the trusted name in commercial cleaning throughout 
                Northwest Arkansas. What started as a small operation with a commitment to quality has grown into 
                the region's premier commercial cleaning service, serving hundreds of businesses across Fayetteville, 
                Bentonville, Rogers, Springdale, and beyond.
              </p>
              <p>
                We understand that a clean facility is essential for your business success. Whether it's creating 
                a productive work environment for your employees, making a positive impression on clients, or 
                maintaining safety standards, we're committed to delivering exceptional cleaning services that 
                exceed your expectations.
              </p>
              <p>
                Our team takes pride in being part of the Northwest Arkansas community. We're not just a cleaning 
                company—we're your neighbors, committed to helping local businesses thrive with reliable, 
                professional cleaning services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            title="Our Core Values"
            subtitle="The principles that guide everything we do"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-4xl text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="What Sets Us Apart"
              className="mb-12"
            />
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Experienced Professionals</h3>
                <p className="text-gray-700">
                  Our cleaning technicians are carefully selected, thoroughly trained, and background-checked for 
                  your peace of mind. We invest in ongoing training to ensure our team stays current with the latest 
                  cleaning techniques, safety protocols, and industry best practices.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Fully Insured & Bonded</h3>
                <p className="text-gray-700">
                  We carry comprehensive liability insurance and bonding to protect your business. You can trust us 
                  with access to your facility knowing that we're fully covered and accountable for our work.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Customized Cleaning Plans</h3>
                <p className="text-gray-700">
                  We recognize that every business has unique cleaning needs. That's why we don't offer one-size-fits-all 
                  solutions. Instead, we work with you to create a customized cleaning plan that addresses your specific 
                  requirements, schedule, and budget.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Quality Assurance</h3>
                <p className="text-gray-700">
                  We maintain rigorous quality control standards with regular inspections and client feedback systems. 
                  If you're ever unsatisfied with our work, we'll make it right—that's our 100% satisfaction guarantee.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Local Expertise</h3>
                <p className="text-gray-700">
                  As a locally-focused company serving Northwest Arkansas, we understand the unique needs of businesses 
                  in our region. We're familiar with the local environment, responsive to your needs, and committed to 
                  the success of our community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <SectionHeading
            title="Proudly Serving Northwest Arkansas"
            className="mb-12"
          />
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 text-center">
              We provide professional commercial cleaning services throughout the Northwest Arkansas region, including:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
              {['Fayetteville', 'Bentonville', 'Rogers', 'Springdale', 'Bella Vista', 'Siloam Springs'].map((city) => (
                <div key={city} className="bg-white rounded-lg p-4 shadow-md">
                  <span className="text-lg font-semibold text-gray-900">{city}, AR</span>
                </div>
              ))}
            </div>
            <p className="text-center mt-8 text-gray-600">
              Don't see your location? Contact us—we serve the entire NWA region!
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experience the Shreve Cleaning Difference
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Let us show you why businesses across Northwest Arkansas trust us for their commercial cleaning needs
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
              Request a Free Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

