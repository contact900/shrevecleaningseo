import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Office Cleaning Services Fayetteville, Bentonville, Rogers | Northwest Arkansas',
  description: 'Professional office cleaning services in Northwest Arkansas. Daily, weekly, and monthly cleaning plans for offices in Fayetteville, Bentonville, Rogers, and Springdale. Call (479) 445-3613.',
  keywords: ['office cleaning Fayetteville', 'office cleaning Bentonville', 'office cleaning Rogers', 'commercial office cleaning NWA', 'janitorial services Northwest Arkansas'],
};

const benefits = [
  'Daily, weekly, or monthly cleaning schedules',
  'Eco-friendly cleaning products',
  'After-hours service to avoid disruptions',
  'Trained and background-checked staff',
  'Comprehensive floor care and carpet cleaning',
  'Restroom sanitation and supplies',
  'Kitchen and break room cleaning',
  'Trash removal and recycling services',
  'Window and glass cleaning',
  'Disinfection of high-touch surfaces',
];

export default function OfficeCleaningPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Office Cleaning Services in Northwest Arkansas
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8">
              Keep your workplace spotless and professional with comprehensive office cleaning services in Fayetteville, Bentonville, Rogers, and Springdale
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

      {/* Overview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Professional Office Cleaning You Can Trust"
              className="mb-12"
            />
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                A clean office is essential for productivity, employee health, and making a positive impression on clients. 
                Shreve Cleaning provides comprehensive office cleaning services throughout Northwest Arkansas, ensuring your 
                workspace is always spotless and professional.
              </p>
              <p>
                Our experienced team understands the unique needs of office environments in Fayetteville, Bentonville, Rogers, 
                and Springdale. We work around your schedule, offering flexible cleaning plans that minimize disruption to 
                your business operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Our Office Cleaning Services Include"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start space-x-3">
                  <FaCheckCircle className="text-green-600 text-xl mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Why Choose Shreve Cleaning for Your Office?"
              className="mb-12"
            />
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Flexible Scheduling</h3>
                <p className="text-gray-700">
                  We understand that every office has different needs. Whether you need daily cleaning for a large 
                  corporate office or weekly service for a small business, we offer flexible schedules that work for you. 
                  Our team can clean after hours, on weekends, or during business hours with minimal disruption.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Serving All of Northwest Arkansas</h3>
                <p className="text-gray-700">
                  From small startups in Fayetteville to corporate headquarters in Bentonville, we provide professional 
                  office cleaning services throughout Northwest Arkansas. Our local team knows the area and is committed 
                  to delivering exceptional service to businesses across Rogers, Springdale, Bella Vista, and beyond.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Health and Safety First</h3>
                <p className="text-gray-700">
                  We use hospital-grade disinfectants and eco-friendly cleaning products to create a healthy work 
                  environment. Our team pays special attention to high-touch surfaces, helping to reduce the spread 
                  of germs and keep your employees healthy and productive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready for a Cleaner Office?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Get a free quote for office cleaning services in Northwest Arkansas. Contact us today!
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
  );
}

