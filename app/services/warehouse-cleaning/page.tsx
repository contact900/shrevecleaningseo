import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Warehouse Cleaning Services Bentonville, Rogers | Northwest Arkansas',
  description: 'Professional warehouse and distribution center cleaning in Northwest Arkansas. Industrial cleaning services in Bentonville, Rogers, Springdale, and Fayetteville. Call (479) 445-3613.',
  keywords: ['warehouse cleaning Bentonville', 'warehouse cleaning Rogers', 'distribution center cleaning NWA', 'industrial cleaning Northwest Arkansas', 'warehouse janitorial services'],
};

const services = [
  'Floor sweeping, scrubbing, and maintenance',
  'Loading dock and receiving area cleaning',
  'Office and break room cleaning',
  'Restroom sanitation',
  'Dust and debris removal from high areas',
  'Equipment and machinery cleaning',
  'Trash and cardboard removal',
  'Safety compliance cleaning',
  'High-traffic area maintenance',
  'Specialized industrial cleaning solutions',
];

export default function WarehouseCleaningPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Warehouse Cleaning Services in Northwest Arkansas
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8">
              Industrial-strength cleaning for warehouses, distribution centers, and manufacturing facilities in Bentonville, Rogers, Springdale, and Fayetteville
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
              title="Professional Warehouse and Industrial Cleaning"
              className="mb-12"
            />
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                Maintaining a clean warehouse is essential for safety, efficiency, and compliance. Shreve Cleaning 
                provides comprehensive warehouse cleaning services throughout Northwest Arkansas, specializing in 
                large-scale industrial and commercial facilities.
              </p>
              <p>
                Whether you operate a distribution center in Bentonville, a manufacturing facility in Rogers, or a 
                storage warehouse in Springdale, our experienced team has the equipment and expertise to handle 
                facilities of any size. We understand the unique challenges of warehouse environments and deliver 
                cleaning solutions that keep your operations running smoothly.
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
              title="Our Warehouse Cleaning Services Include"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <div key={service} className="flex items-start space-x-3">
                  <FaCheckCircle className="text-green-600 text-xl mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{service}</span>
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
              title="Why Northwest Arkansas Warehouses Choose Shreve Cleaning"
              className="mb-12"
            />
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Industrial-Grade Equipment</h3>
                <p className="text-gray-700">
                  We invest in professional-grade cleaning equipment designed for large-scale facilities. From 
                  industrial floor scrubbers to high-reach cleaning tools, we have everything needed to maintain 
                  your warehouse to the highest standards.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Safety and Compliance</h3>
                <p className="text-gray-700">
                  A clean warehouse is a safe warehouse. We help you maintain OSHA compliance and reduce workplace 
                  hazards by keeping floors clear of debris, managing spills promptly, and maintaining high-traffic 
                  areas. Our team is trained in warehouse safety protocols and works efficiently without disrupting 
                  your operations.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Flexible Scheduling for 24/7 Operations</h3>
                <p className="text-gray-700">
                  We understand that many warehouses operate around the clock. That's why we offer flexible scheduling 
                  options, including night shifts and weekend service, to clean your facility without interfering with 
                  your business operations. Serving Bentonville, Rogers, Fayetteville, Springdale, and all of NWA.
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
            Keep Your Warehouse Clean and Safe
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Get a free quote for warehouse cleaning services in Northwest Arkansas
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

