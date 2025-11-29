import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import { FaMapMarkerAlt, FaPhone, FaArrowRight } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Service Locations - Commercial Cleaning Throughout Northwest Arkansas',
  description: 'Shreve Cleaning provides professional commercial cleaning services throughout Northwest Arkansas including Fayetteville, Bentonville, Rogers, Springdale, Bella Vista, and Siloam Springs.',
  keywords: ['commercial cleaning NWA', 'cleaning services Northwest Arkansas', 'janitorial services Arkansas'],
};

const locations = [
  {
    city: 'Fayetteville',
    slug: 'fayetteville',
    description: 'Serving the University of Arkansas area, downtown Fayetteville, and surrounding business districts with professional commercial cleaning.',
    highlights: ['Downtown District', 'University Area', 'Medical District', 'Millsap Mountain'],
  },
  {
    city: 'Bentonville',
    slug: 'bentonville',
    description: 'Professional cleaning services for Bentonville\'s corporate headquarters, retail spaces, and growing business community.',
    highlights: ['Downtown Square', 'Corporate Offices', 'Retail Centers', 'Business Parks'],
  },
  {
    city: 'Rogers',
    slug: 'rogers',
    description: 'Commercial cleaning solutions for Rogers businesses, warehouses, and distribution centers throughout the area.',
    highlights: ['Historic Downtown', 'Industrial Parks', 'Distribution Centers', 'Pinnacle Hills'],
  },
  {
    city: 'Springdale',
    slug: 'springdale',
    description: 'Reliable commercial and industrial cleaning services for Springdale\'s diverse business landscape.',
    highlights: ['Business Districts', 'Industrial Areas', 'Churches', 'Commercial Centers'],
  },
  {
    city: 'Bella Vista',
    slug: 'bella-vista',
    description: 'Quality commercial cleaning services for Bella Vista businesses and facilities.',
    highlights: ['Business Corridors', 'Office Complexes', 'Retail Spaces', 'Community Facilities'],
  },
  {
    city: 'Siloam Springs',
    slug: 'siloam-springs',
    description: 'Professional cleaning services for Siloam Springs commercial facilities and businesses.',
    highlights: ['Downtown Area', 'Business District', 'John Brown University', 'Industrial Sector'],
  },
];

export default function LocationsPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Serving All of Northwest Arkansas
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              Professional commercial cleaning services in every major city across NWA
            </p>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            title="Our Service Locations"
            subtitle="Click on a city to learn more about our services in your area"
            className="mb-16"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="group"
              >
                <div className="card p-8 h-full hover:border-primary-500 border-2 border-transparent transition-all duration-300">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 transition-colors duration-300">
                      <FaMapMarkerAlt className="text-2xl text-primary-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
                        {location.city}, AR
                      </h2>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    {location.description}
                  </p>
                  
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Areas Served:</h3>
                    <ul className="space-y-1">
                      {location.highlights.map((highlight) => (
                        <li key={highlight} className="text-sm text-gray-600">
                          • {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center text-primary-600 font-semibold group-hover:underline">
                    <span>View Services</span>
                    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Professional Cleaning?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote for your location
          </p>
          <a
            href="tel:4794453613"
            className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
          >
            <FaPhone />
            <span>Call (479) 445-3613</span>
          </a>
        </div>
      </section>
    </div>
  );
}

