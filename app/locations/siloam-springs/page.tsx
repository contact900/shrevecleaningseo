import React from 'react';
import { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FAQ from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema, faqSchema } from '@/lib/schema';
import Button from '@/components/ui/Button';
import { FaPhone, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';
import { cityData } from '@/lib/cityPages';

const city = cityData['siloam-springs'];

export const metadata: Metadata = {
  title: `Commercial Cleaning Services in ${city.name}, AR | Shreve Cleaning`,
  description: city.metaDescription,
  keywords: [`commercial cleaning ${city.name}`, `${city.name} janitorial services`, `office cleaning ${city.name} AR`],
};

const citySchema = {
  ...localBusinessSchema,
  name: `Shreve Cleaning - ${city.name}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: city.name,
    addressRegion: 'AR',
    postalCode: city.zip,
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: city.lat,
    longitude: city.lng,
  },
  areaServed: {
    '@type': 'City',
    name: city.name,
    '@id': city.wikiUrl,
  },
};

export default function SiloamSpringsPage() {
  return (
    <>
      <SchemaMarkup schema={[citySchema, faqSchema(city.faqs)]} />
      
      <div className="pt-24">
        <Breadcrumbs items={[
          { name: 'Locations', href: '/locations' },
          { name: city.name, href: `/locations/${city.slug}` },
        ]} />

        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <FaMapMarkerAlt className="text-3xl" />
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">{city.name}, AR</h1>
              </div>
              <p className="text-xl md:text-2xl text-primary-100 mb-8">{city.heroSubtitle}</p>
              <a href="tel:4794453613" className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4">
                <FaPhone /><span>Call (479) 445-3613</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading title={`Commercial Cleaning Services in ${city.name}`} className="mb-12" />
              <div className="space-y-6 text-lg text-gray-700">
                <p>{city.mainDescription}</p>
                <p>{city.secondaryDescription}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <SectionHeading title={`Areas We Serve in ${city.name}`} className="mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {city.areas.map((area) => (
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
              <SectionHeading title={`Our ${city.name} Commercial Cleaning Services`} className="mb-12" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {city.services.map((service) => (
                  <div key={service.title} className="card p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
                    <p className="text-gray-600">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading title={`Why ${city.name} Businesses Choose Shreve Cleaning`} className="mb-12" />
              <div className="space-y-8">
                {city.uniqueSellingPoints.map((point) => (
                  <div key={point.title}>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{point.title}</h3>
                    <p className="text-gray-700">{point.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <SectionHeading title="Frequently Asked Questions" subtitle={`Common questions about our ${city.name} commercial cleaning services`} className="mb-12" />
              <FAQ items={city.faqs} />
            </div>
          </div>
        </section>

        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready for Professional Cleaning in {city.name}?
            </h2>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Get a free quote for commercial cleaning services in {city.name}, Arkansas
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

