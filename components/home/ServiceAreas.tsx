import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';

const serviceAreas = [
  {
    name: 'Fayetteville',
    description: 'Comprehensive commercial cleaning services for businesses throughout Fayetteville and surrounding areas.',
  },
  {
    name: 'Bentonville',
    description: 'Professional office and warehouse cleaning solutions in Bentonville, home to major corporations.',
  },
  {
    name: 'Rogers',
    description: 'Trusted commercial janitorial services for Rogers businesses of all sizes and industries.',
  },
  {
    name: 'Springdale',
    description: 'Expert cleaning services for commercial facilities, churches, and industrial spaces in Springdale.',
  },
  {
    name: 'Bella Vista',
    description: 'Quality commercial cleaning services tailored to Bella Vista business needs.',
  },
  {
    name: 'Siloam Springs',
    description: 'Reliable commercial cleaning solutions for Siloam Springs and the greater NWA region.',
  },
];

export default function ServiceAreas() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <SectionHeading
          title="Serving All of Northwest Arkansas"
          subtitle="Professional commercial cleaning services across the entire NWA region"
          className="mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceAreas.map((area) => (
            <div key={area.name} className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-3 mb-3">
                <FaMapMarkerAlt className="text-primary-600 text-xl mt-1 flex-shrink-0" />
                <h3 className="text-xl font-bold text-gray-900">{area.name}, AR</h3>
              </div>
              <p className="text-gray-600 mb-4">{area.description}</p>
              <div className="flex items-center text-sm text-green-600 font-medium">
                <FaCheckCircle className="mr-2" />
                <span>Available 24/7</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-lg text-gray-700 mb-4">
            Don't see your area listed? We service the entire Northwest Arkansas region!
          </p>
          <a
            href="tel:4794453613"
            className="btn-call inline-flex items-center space-x-2"
          >
            <span>Call (479) 445-3613 to Confirm Service</span>
          </a>
        </div>
      </div>
    </section>
  );
}

