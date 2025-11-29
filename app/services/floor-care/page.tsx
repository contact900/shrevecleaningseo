import type { Metadata } from 'next';
import { Phone, CheckCircle, Sparkles, Shield, Clock, Award } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Commercial Floor Care Services | Stripping, Waxing & Buffing NWA',
  description: 'Professional commercial floor care services in Northwest Arkansas including floor stripping, waxing, buffing, and maintenance for all flooring types in Fayetteville, Bentonville, Rogers, and Springdale.',
  keywords: 'commercial floor care NWA, floor stripping and waxing Arkansas, floor buffing services, commercial floor maintenance Fayetteville, floor care Bentonville',
};

const services = [
  {
    icon: Sparkles,
    title: 'Floor Stripping & Waxing',
    description: 'Complete floor restoration with professional stripping and high-quality wax application for lasting shine and protection'
  },
  {
    icon: Shield,
    title: 'Floor Buffing & Burnishing',
    description: 'Restore and maintain floor shine with professional buffing and burnishing services'
  },
  {
    icon: Clock,
    title: 'Regular Maintenance',
    description: 'Ongoing floor care programs to keep your floors looking their best day after day'
  },
  {
    icon: Award,
    title: 'All Floor Types',
    description: 'Expert care for VCT, tile, concrete, hardwood, and specialty commercial flooring'
  },
];

const floorCareServices = [
  'Floor stripping and waxing',
  'High-speed buffing and burnishing',
  'Scrub and recoat services',
  'Daily maintenance cleaning',
  'Carpet cleaning and extraction',
  'Tile and grout cleaning',
  'Concrete floor cleaning and sealing',
  'Hardwood floor care and refinishing',
  'Floor finish application',
  'Scuff mark removal',
  'Deep cleaning and restoration',
  'Protective coating application',
];

const floorTypes = [
  {
    type: 'VCT (Vinyl Composition Tile)',
    description: 'Professional stripping, waxing, and buffing for VCT floors to maintain shine and durability',
  },
  {
    type: 'Ceramic & Porcelain Tile',
    description: 'Deep cleaning, grout restoration, and sealing for tile floors',
  },
  {
    type: 'Concrete',
    description: 'Cleaning, sealing, and polishing for concrete floors in warehouses and industrial facilities',
  },
  {
    type: 'Hardwood',
    description: 'Gentle cleaning, refinishing, and protective coating for hardwood floors',
  },
  {
    type: 'Carpet',
    description: 'Deep extraction cleaning, spot treatment, and maintenance for commercial carpeting',
  },
  {
    type: 'Luxury Vinyl Tile (LVT)',
    description: 'Specialized cleaning and maintenance for modern LVT flooring',
  },
];

const faqs = [
  {
    question: 'How often should commercial floors be stripped and waxed?',
    answer: 'Most commercial floors benefit from stripping and waxing every 6-12 months, depending on traffic levels. High-traffic areas may need it more frequently, while low-traffic areas can go longer. We\'ll assess your facility and recommend a schedule that maintains appearance while optimizing costs.'
  },
  {
    question: 'What is the difference between buffing and burnishing?',
    answer: 'Buffing uses slower speeds (150-300 RPM) to clean and maintain floor finish. Burnishing uses high-speed machines (1000-2000 RPM) to create a high-gloss shine. Buffing is typically done more frequently for maintenance, while burnishing provides deeper shine restoration. We use both techniques based on your floor type and desired results.'
  },
  {
    question: 'Can you work around our business hours?',
    answer: 'Yes! We specialize in after-hours floor care services to minimize disruption to your business operations. We can schedule stripping, waxing, and buffing during evenings, weekends, or other times that work for your schedule.'
  },
  {
    question: 'How long does floor stripping and waxing take?',
    answer: 'The time depends on the size of the area and floor condition. A typical office floor (5,000-10,000 sq ft) takes 4-8 hours. Larger facilities may take a full day or be done in sections. We\'ll provide a timeline during your consultation and work efficiently to minimize disruption.'
  },
  {
    question: 'What types of floor finishes do you use?',
    answer: 'We use high-quality commercial-grade floor finishes appropriate for each floor type. For VCT floors, we use premium polymer finishes that provide durability and shine. We select products based on your traffic levels, appearance requirements, and maintenance preferences.'
  },
  {
    question: 'Do you provide floor care maintenance programs?',
    answer: 'Yes! We offer comprehensive floor care maintenance programs that include regular buffing, spot cleaning, and periodic recoat services. These programs extend the life of your floor finish, maintain appearance, and reduce the frequency of full stripping and waxing.'
  },
];

export default function FloorCarePage() {
  return (
    <>
      <SchemaMarkup schema={localBusinessSchema} />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs 
              items={[
                { label: 'Services', href: '/services' },
                { label: 'Floor Care', href: '/services/floor-care' }
              ]}
            />
            <div className="max-w-3xl mt-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Commercial Floor Care Services
              </h1>
              <p className="text-xl mb-8 text-primary-100">
                Professional floor stripping, waxing, buffing, and maintenance services for commercial facilities 
                throughout Northwest Arkansas. Keep your floors looking their best with expert floor care.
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

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Professional Floor Care Solutions"
              subtitle="Comprehensive floor maintenance services for all commercial flooring types in Fayetteville, Bentonville, Rogers, and Springdale"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-neutral-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Complete Floor Care Services"
              subtitle="Everything you need to maintain beautiful, professional floors"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {floorCareServices.map((service, index) => (
                <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Floor Stripping & Waxing Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-neutral-900">
                  Floor Stripping & Waxing
                </h2>
                <p className="text-neutral-600 mb-4">
                  Floor stripping and waxing is the foundation of professional floor care. Over time, 
                  floor finish becomes dull, scratched, and discolored. Stripping removes the old finish 
                  completely, while waxing applies a fresh, protective coating that restores shine and durability.
                </p>
                <h3 className="text-xl font-semibold mb-3 text-neutral-900">Our Process:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Preparation:</strong> Move furniture, apply stripper, and allow proper dwell time
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Stripping:</strong> Remove old finish completely using floor machines and proper techniques
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Rinsing:</strong> Thoroughly rinse and dry the floor to remove all stripper residue
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Waxing:</strong> Apply multiple coats of high-quality floor finish for maximum protection and shine
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Curing:</strong> Allow proper drying time between coats for optimal results
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">
                  Benefits of Professional Stripping & Waxing
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Restores original floor appearance and shine</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Extends floor life and protects the surface</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Improves safety with proper slip resistance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Creates professional, welcoming appearance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Reduces long-term maintenance costs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Buffing & Burnishing Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="bg-white p-8 rounded-lg">
                <h2 className="text-3xl font-bold mb-6 text-neutral-900">
                  Floor Buffing & Burnishing
                </h2>
                <p className="text-neutral-600 mb-4">
                  Regular buffing and burnishing maintain floor shine between full stripping and waxing. 
                  These services extend the life of your floor finish and keep your floors looking professional.
                </p>
                <h3 className="text-xl font-semibold mb-3 text-neutral-900">Buffing Services:</h3>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Scrub and recoat to refresh floor appearance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">High-speed burnishing for maximum shine</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Scuff mark removal and spot treatment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">Regular maintenance buffing programs</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">
                  When to Schedule Buffing
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Weekly/Monthly:</strong> Regular buffing maintains shine and removes scuffs
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Quarterly:</strong> Scrub and recoat refreshes appearance without full strip
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Before Events:</strong> Quick burnishing for special occasions or inspections
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>As Needed:</strong> Spot buffing for scuff marks and traffic patterns
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Floor Types Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Floor Care for All Floor Types"
              subtitle="Expert services for every commercial flooring surface"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {floorTypes.map((floor, index) => (
                <div key={index} className="bg-neutral-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-semibold mb-2 text-neutral-900">{floor.type}</h3>
                  <p className="text-neutral-600">{floor.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Frequently Asked Questions"
              subtitle="Answers about commercial floor care services"
            />
            <FAQ items={faqs} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Professional Floor Care for Your NWA Facility
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Keep your floors looking their best with professional stripping, waxing, and buffing services. 
              Serving Fayetteville, Bentonville, Rogers, Springdale, and all of Northwest Arkansas.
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
    </>
  );
}

