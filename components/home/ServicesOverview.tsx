import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/ui/ServiceCard';
import { FaBuilding, FaWarehouse, FaChurch, FaHardHat, FaBroom, FaHospital } from 'react-icons/fa';

const services = [
  {
    title: 'Office Cleaning',
    description: 'Keep your workplace spotless and professional with our comprehensive office cleaning services in Northwest Arkansas.',
    icon: FaBuilding,
    href: '/services/office-cleaning',
  },
  {
    title: 'Warehouse Cleaning',
    description: 'Industrial-strength cleaning for warehouses and distribution centers throughout Bentonville and Rogers.',
    icon: FaWarehouse,
    href: '/services/warehouse-cleaning',
  },
  {
    title: 'Church Cleaning',
    description: 'Maintain a welcoming, pristine environment for your congregation with our specialized church cleaning services.',
    icon: FaChurch,
    href: '/services/church-cleaning',
  },
  {
    title: 'Construction Cleaning',
    description: 'Post-construction cleaning services to transform your new or renovated space into a move-in ready facility.',
    icon: FaHardHat,
    href: '/services/construction-cleanup',
  },
  {
    title: 'Floor Care',
    description: 'Professional floor stripping, waxing, buffing, and maintenance services to keep your commercial floors looking their best.',
    icon: FaBroom,
    href: '/services/floor-care',
  },
  {
    title: 'Medical Cleaning',
    description: 'Specialized cleaning for medical offices and healthcare facilities with strict infection control protocols.',
    icon: FaHospital,
    href: '/services/medical-office-cleaning',
  },
];

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <SectionHeading
          title="Our Commercial Cleaning Services"
          subtitle="Comprehensive cleaning solutions tailored to your business needs in Northwest Arkansas"
          className="mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

