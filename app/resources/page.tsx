import type { Metadata } from 'next';
import { Phone, Book } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import ResourceCard from '@/components/resources/ResourceCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Commercial Cleaning Resources | Guides & Checklists | Shreve Cleaning NWA',
  description: 'Free commercial cleaning resources, guides, and checklists for Northwest Arkansas businesses. Expert cleaning tips from Shreve Cleaning.',
  keywords: 'commercial cleaning resources, cleaning checklists, cleaning guides, cleaning tips NWA, facility maintenance guides',
};

const resources = [
  {
    icon: 'CheckSquare',
    title: 'Office Cleaning Checklist',
    description: 'Comprehensive daily, weekly, and monthly cleaning checklist for commercial offices.',
    category: 'Checklist',
    benefit: 'Ensure nothing is missed in your cleaning routine',
  },
  {
    icon: 'FileText',
    title: 'Warehouse Cleaning Safety Guide',
    description: 'OSHA-compliant safety protocols for industrial and warehouse facility cleaning.',
    category: 'Guide',
    benefit: 'Maintain a safe workplace and avoid violations',
  },
  {
    icon: 'Book',
    title: 'Healthcare Facility Cleaning Standards',
    description: 'Infection control and CDC-recommended protocols for medical office cleaning.',
    category: 'Guide',
    benefit: 'Protect patients with proper sanitization',
  },
  {
    icon: 'CheckSquare',
    title: 'Restaurant Cleaning Schedule Template',
    description: 'Health-code compliant daily and deep cleaning schedule for food service facilities.',
    category: 'Template',
    benefit: 'Stay organized and pass health inspections',
  },
  {
    icon: 'FileText',
    title: 'Green Cleaning Product Guide',
    description: 'Understanding eco-friendly cleaning products, certifications, and best practices.',
    category: 'Guide',
    benefit: 'Make informed decisions about sustainable cleaning',
  },
  {
    icon: 'Lightbulb',
    title: 'Hiring a Commercial Cleaner: What to Ask',
    description: '25 essential questions to ask before hiring a commercial cleaning company.',
    category: 'Guide',
    benefit: 'Choose the right cleaning partner with confidence',
  },
  {
    icon: 'CheckSquare',
    title: 'School Cleaning Checklist',
    description: 'Child-safe, comprehensive cleaning checklist for educational facilities.',
    category: 'Checklist',
    benefit: 'Maintain healthy learning environments for students',
  },
  {
    icon: 'Book',
    title: 'Retail Store Cleaning Best Practices',
    description: 'Customer-focused cleaning strategies that enhance shopping experience and sales.',
    category: 'Guide',
    benefit: 'Create inviting stores that customers love',
  },
  {
    icon: 'FileText',
    title: 'Floor Care Maintenance Guide',
    description: 'Proper care techniques for carpet, tile, hardwood, and other commercial flooring.',
    category: 'Guide',
    benefit: 'Extend flooring life and maintain appearance',
  },
];

const categoryColors = {
  'Checklist': 'bg-blue-100 text-blue-800',
  'Guide': 'bg-green-100 text-green-800',
  'Template': 'bg-purple-100 text-purple-800',
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Commercial Cleaning Resources
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Free guides, checklists, and best practices to help Northwest Arkansas businesses 
              maintain cleaner, healthier, and safer facilities.
            </p>
            <Button 
              href="/contact" 
              variant="secondary" 
              size="lg"
              className="inline-flex items-center justify-center"
            >
              Get Professional Cleaning Help
            </Button>
          </div>
        </div>
      </section>

      {/* Resource Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Expert Cleaning Resources for Your Business"
            subtitle="Practical guides and checklists from Northwest Arkansas cleaning professionals"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <ResourceCard
                key={index}
                icon={resource.icon}
                title={resource.title}
                description={resource.description}
                category={resource.category}
                benefit={resource.benefit}
                categoryColors={categoryColors}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Blog CTA */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                  Want More Cleaning Insights?
                </h2>
                <p className="text-lg text-neutral-600 mb-6">
                  Visit our blog for in-depth articles, tips, and best practices for commercial cleaning 
                  in Northwest Arkansas. From seasonal cleaning guides to industry-specific advice, we cover it all.
                </p>
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <Book className="w-5 h-5 mr-2" />
                  Explore Our Blog
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary-600 mb-1">10+</p>
                  <p className="text-sm text-neutral-700">Expert Articles</p>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary-600 mb-1">5+</p>
                  <p className="text-sm text-neutral-700">Industries Covered</p>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary-600 mb-1">6</p>
                  <p className="text-sm text-neutral-700">Case Studies</p>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary-600 mb-1">100%</p>
                  <p className="text-sm text-neutral-700">Free Resources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solutions CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Custom Cleaning Solutions?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            While resources are helpful, nothing beats professional, customized cleaning services. 
            Let Shreve Cleaning create a cleaning program tailored to your Northwest Arkansas facility.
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
              Request Free Quote
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ About Resources */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Resource Questions</h2>
          <div className="space-y-6">
            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-neutral-900 mb-2">
                Are these resources really free?
              </h3>
              <p className="text-neutral-600">
                Yes! All our resources are completely free. We believe in providing value to Northwest Arkansas 
                businesses whether you use our cleaning services or not. Some resources may require you to submit 
                a request form so we can send them directly to you.
              </p>
            </div>
            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-neutral-900 mb-2">
                Can I request a custom checklist for my specific facility?
              </h3>
              <p className="text-neutral-600">
                Absolutely! Contact us and we'll work with you to create a customized cleaning checklist or guide 
                tailored to your facility's unique needs, industry requirements, and schedule.
              </p>
            </div>
            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-neutral-900 mb-2">
                Do you provide training on these best practices?
              </h3>
              <p className="text-neutral-600">
                Yes! If you become a Shreve Cleaning client, we provide training on proper cleaning protocols, 
                product usage, and best practices for your staff if needed. For non-clients, our resources serve 
                as educational guides you can implement on your own.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

