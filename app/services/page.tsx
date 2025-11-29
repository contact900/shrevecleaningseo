import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/ui/ServiceCard';
import Button from '@/components/ui/Button';
import { FaBuilding, FaWarehouse, FaChurch, FaHardHat, FaBroom, FaHospital } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Commercial Cleaning Services in Northwest Arkansas',
  description: 'Comprehensive commercial cleaning services in NWA including office cleaning, warehouse cleaning, church cleaning, and construction cleanup in Fayetteville, Bentonville, Rogers, and Springdale.',
  keywords: ['commercial cleaning services', 'Northwest Arkansas cleaning', 'professional janitorial services NWA', 'business cleaning Arkansas'],
};

const services = [
  {
    title: 'Office Cleaning',
    description: 'Professional office cleaning services to maintain a clean, healthy, and productive work environment.',
    icon: FaBuilding,
    href: '/services/office-cleaning',
  },
  {
    title: 'Warehouse Cleaning',
    description: 'Industrial cleaning solutions for warehouses, distribution centers, and manufacturing facilities.',
    icon: FaWarehouse,
    href: '/services/warehouse-cleaning',
  },
  {
    title: 'Church Cleaning',
    description: 'Specialized cleaning services for churches and religious facilities with respect and care.',
    icon: FaChurch,
    href: '/services/church-cleaning',
  },
  {
    title: 'Construction Cleanup',
    description: 'Post-construction cleaning to prepare your new or renovated space for occupancy.',
    icon: FaHardHat,
    href: '/services/construction-cleanup',
  },
  {
    title: 'Retail Cleaning',
    description: 'Keep your retail space inviting and spotless to enhance the customer experience.',
    icon: FaBroom,
    href: '/services/retail-store-cleaning',
  },
  {
    title: 'Medical Facility Cleaning',
    description: 'Specialized cleaning for medical offices and healthcare facilities with strict protocols.',
    icon: FaHospital,
    href: '/services/medical-office-cleaning',
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Commercial Cleaning Services in Northwest Arkansas
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
            Professional, reliable, and comprehensive cleaning solutions for businesses across Fayetteville, Bentonville, Rogers, Springdale, and all of NWA
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            title="Our Comprehensive Services"
            subtitle="Tailored cleaning solutions for every type of commercial facility"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Custom Cleaning Solutions"
              subtitle="Every business is unique, and so are our cleaning plans"
              className="mb-12"
            />
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                At Shreve Cleaning, we understand that different commercial spaces have different cleaning needs. 
                Whether you operate a small office in Fayetteville, a large warehouse in Bentonville, or a church 
                in Springdale, we create customized cleaning plans that match your specific requirements and budget.
              </p>
              <p>
                Our comprehensive commercial cleaning services include:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Floor care (sweeping, mopping, buffing, waxing, carpet cleaning)</li>
                <li>Restroom sanitation and restocking</li>
                <li>Trash removal and recycling</li>
                <li>Window and glass cleaning</li>
                <li>Dusting and surface sanitization</li>
                <li>Break room and kitchen cleaning</li>
                <li>High-traffic area maintenance</li>
                <li>Specialized equipment cleaning</li>
              </ul>
            </div>
            <div className="mt-12 text-center">
              <Button href="/contact" variant="primary" className="text-lg px-8 py-4">
                Request a Custom Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Contact us today for a free consultation and quote
          </p>
          <a
            href="tel:4794453613"
            className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
          >
            <span>Call (479) 445-3613</span>
          </a>
        </div>
      </section>
    </div>
  );
}

