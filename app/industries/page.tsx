import type { Metadata } from 'next';
import { Phone, Building2, GraduationCap, Utensils, Factory } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Industries We Serve | Commercial Cleaning by Industry NWA',
  description: 'Specialized commercial cleaning services for healthcare, education, hospitality, and manufacturing industries in Northwest Arkansas. Industry-specific expertise for Fayetteville, Bentonville, Rogers businesses.',
  keywords: 'industry cleaning NWA, healthcare cleaning Arkansas, education facility cleaning, hospitality cleaning, manufacturing cleaning Northwest Arkansas',
};

const industries = [
  {
    icon: Building2,
    title: 'Healthcare Facilities',
    description: 'HIPAA-compliant, infection-control cleaning for medical offices, clinics, and healthcare facilities.',
    features: ['Medical office cleaning', 'Dental & orthodontic practices', 'Urgent care centers', 'Veterinary clinics'],
    href: '/industries/healthcare',
    color: 'primary'
  },
  {
    icon: GraduationCap,
    title: 'Educational Institutions',
    description: 'Child-safe, health-focused cleaning for schools, universities, and educational facilities.',
    features: ['Elementary & secondary schools', 'Universities & colleges', 'Preschools & daycare', 'Trade schools'],
    href: '/industries/education',
    color: 'accent'
  },
  {
    icon: Utensils,
    title: 'Hospitality & Food Service',
    description: 'Health-code compliant cleaning for restaurants, hotels, and hospitality businesses.',
    features: ['Restaurants & cafes', 'Hotels & lodging', 'Event venues', 'Bars & entertainment'],
    href: '/industries/hospitality',
    color: 'primary'
  },
  {
    icon: Factory,
    title: 'Manufacturing & Industrial',
    description: 'Safety-focused cleaning for warehouses, factories, and industrial facilities.',
    features: ['Warehouses & distribution', 'Manufacturing plants', 'Production facilities', 'Industrial spaces'],
    href: '/industries/manufacturing',
    color: 'accent'
  },
];

export default function IndustriesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Industry-Specific Cleaning Expertise
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Every industry has unique cleaning needs and standards. Shreve Cleaning delivers specialized 
              commercial cleaning services tailored to your industry's requirements throughout Northwest Arkansas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                href="tel:479-445-3613" 
                variant="secondary" 
                size="lg"
                className="inline-flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call (479) 445-3613
              </Button>
              <Button 
                href="/contact" 
                variant="outline" 
                size="lg"
                className="bg-white/10 hover:bg-white/20 text-white border-white"
              >
                Request Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Industries We Serve in Northwest Arkansas"
            subtitle="Specialized cleaning solutions for every industry"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((industry, index) => {
              const IconComponent = industry.icon;
              return (
                <Link 
                  key={index} 
                  href={industry.href}
                  className="group bg-neutral-50 rounded-lg p-8 hover:shadow-xl transition-shadow border border-neutral-200 hover:border-primary-300"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-${industry.color}-100 text-${industry.color}-600 rounded-full mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3 text-neutral-900 group-hover:text-primary-600 transition-colors">
                    {industry.title}
                  </h2>
                  <p className="text-neutral-600 mb-4">
                    {industry.description}
                  </p>
                  <ul className="space-y-2 mb-4">
                    {industry.features.map((feature, fIndex) => (
                      <li key={fIndex} className="text-sm text-neutral-700">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                  <span className="text-primary-600 font-semibold group-hover:underline">
                    Learn More →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Industry Expertise Matters */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-neutral-900">
              Why Industry-Specific Cleaning Matters
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              Generic cleaning doesn't cut it. Different industries have unique requirements, regulations, 
              and challenges. Our industry-specific expertise ensures:
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2 text-neutral-900">Compliance</h3>
                <p className="text-neutral-600">
                  We understand industry regulations like HIPAA for healthcare, health codes for food service, 
                  and OSHA standards for industrial facilities.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2 text-neutral-900">Safety</h3>
                <p className="text-neutral-600">
                  Industry-appropriate products and techniques protect your staff, customers, and facility 
                  from hazards specific to your business type.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2 text-neutral-900">Efficiency</h3>
                <p className="text-neutral-600">
                  Experience with your industry means we work faster and smarter, understanding what's most 
                  important and how to achieve results.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2 text-neutral-900">Quality</h3>
                <p className="text-neutral-600">
                  Specialized training and equipment for your industry type delivers superior cleaning 
                  outcomes that meet your specific standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Industry Expertise Meets Local Service
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Get specialized commercial cleaning tailored to your industry's unique needs. 
            Serving all of Northwest Arkansas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              href="tel:479-445-3613" 
              variant="secondary" 
              size="lg"
              className="inline-flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call (479) 445-3613
            </Button>
            <Button 
              href="/contact" 
              variant="outline" 
              size="lg"
              className="bg-white/10 hover:bg-white/20 text-white border-white"
            >
              Get Free Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

