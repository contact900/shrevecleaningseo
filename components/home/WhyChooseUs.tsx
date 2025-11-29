import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { FaShieldAlt, FaClock, FaStar, FaLeaf, FaUsers, FaAward } from 'react-icons/fa';

const features = [
  {
    title: 'Fully Insured & Bonded',
    description: 'Complete peace of mind with comprehensive insurance coverage for all our commercial cleaning services.',
    icon: FaShieldAlt,
  },
  {
    title: 'Flexible Scheduling',
    description: 'We work around your schedule with 24/7 availability to minimize disruption to your business operations.',
    icon: FaClock,
  },
  {
    title: 'Quality Guaranteed',
    description: 'Our 100% satisfaction guarantee ensures your facility meets the highest cleanliness standards.',
    icon: FaStar,
  },
  {
    title: 'Eco-Friendly Products',
    description: 'We use environmentally safe cleaning products that are tough on dirt but gentle on the planet.',
    icon: FaLeaf,
  },
  {
    title: 'Trained Professionals',
    description: 'Our experienced team undergoes rigorous training and background checks for your security.',
    icon: FaUsers,
  },
  {
    title: 'Industry Certified',
    description: 'Certified commercial cleaning professionals with expertise in industry best practices.',
    icon: FaAward,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          title="Why Choose Shreve Cleaning?"
          subtitle="Experience the difference that professional commercial cleaning makes for your Northwest Arkansas business"
          className="mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="text-3xl text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

