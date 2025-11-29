import type { Metadata } from 'next';
import { Phone, CheckCircle, Utensils, Shield, Clock, Star } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Restaurant Cleaning Services | Commercial Kitchen Cleaning NWA',
  description: 'Professional restaurant and commercial kitchen cleaning services in Northwest Arkansas. Health-code compliant cleaning for Fayetteville, Bentonville, Rogers dining establishments.',
  keywords: 'restaurant cleaning NWA, commercial kitchen cleaning Arkansas, restaurant cleaning Fayetteville, kitchen cleaning Bentonville, food service cleaning Rogers',
};

const benefits = [
  {
    icon: Shield,
    title: 'Health Code Compliant',
    description: 'Meet and exceed health department standards'
  },
  {
    icon: Utensils,
    title: 'Food-Safe Products',
    description: 'NSF-certified chemicals safe for food areas'
  },
  {
    icon: Clock,
    title: 'After-Hours Service',
    description: 'Clean while you\'re closed, ready when you open'
  },
  {
    icon: Star,
    title: 'Deep Clean Expertise',
    description: 'Grease, grime, and the toughest restaurant messes'
  },
];

const services = [
  'Dining room cleaning and sanitization',
  'Kitchen floor degreasing and cleaning',
  'Hood and exhaust system cleaning coordination',
  'Line cooking area sanitization',
  'Prep area deep cleaning',
  'Walk-in cooler and freezer cleaning',
  'Restroom cleaning and restocking',
  'Entryway and lobby maintenance',
  'Window and glass cleaning',
  'Bar area cleaning and sanitization',
  'High chair and booster seat cleaning',
  'Trash removal and grease disposal coordination',
];

const restaurantTypes = [
  {
    type: 'Full-Service Restaurants',
    description: 'Casual dining, fine dining, and family restaurants',
  },
  {
    type: 'Fast Casual & Quick Service',
    description: 'Fast-paced environments with high volume cleaning needs',
  },
  {
    type: 'Bars & Brewpubs',
    description: 'Specialized cleaning for bar areas and brewing facilities',
  },
  {
    type: 'Cafes & Coffee Shops',
    description: 'Counter service and cozy dining spaces',
  },
  {
    type: 'Catering Facilities',
    description: 'Commercial kitchens and prep spaces',
  },
  {
    type: 'Food Courts & University Dining',
    description: 'Large-scale dining facilities with multiple stations',
  },
];

const faqs = [
  {
    question: 'Do you use food-safe cleaning products?',
    answer: 'Absolutely. All cleaning products used in food preparation and dining areas are NSF-certified and safe for food service environments. We follow strict protocols to ensure no contamination risk to food or food-contact surfaces.'
  },
  {
    question: 'Can you handle deep cleaning for health inspections?',
    answer: 'Yes! We provide comprehensive deep cleaning services to help you prepare for health inspections. We know what inspectors look for and ensure your kitchen, dining areas, and restrooms meet all health code requirements.'
  },
  {
    question: 'What about grease buildup in the kitchen?',
    answer: 'Grease is our specialty. We use commercial-grade degreasers and techniques to tackle grease on floors, walls, equipment, and surfaces. Our team has extensive experience with the unique challenges of restaurant kitchens.'
  },
  {
    question: 'Do you coordinate with hood cleaning services?',
    answer: 'Yes, we can work alongside your hood cleaning service or help you schedule these critical services. While we handle general cleaning, hood systems require specialized service, and we ensure coordination for comprehensive kitchen cleanliness.'
  },
  {
    question: 'Can you clean dining areas during slower hours?',
    answer: 'We typically recommend after-hours cleaning for best results, but we can accommodate mid-day deep cleaning during slower periods if needed. Many restaurants prefer us to clean after closing so everything is fresh for the next service.'
  },
  {
    question: 'What if we need emergency cleaning after a spill or incident?',
    answer: 'We provide emergency response services for restaurants. Whether it\'s a major spill, plumbing issue aftermath, or any cleaning emergency, call us and we\'ll dispatch a team immediately.'
  },
];

export default function RestaurantCleaningPage() {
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
                { label: 'Restaurant Cleaning', href: '/services/restaurant-cleaning' }
              ]}
            />
            <div className="max-w-3xl mt-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Restaurant & Commercial Kitchen Cleaning
              </h1>
              <p className="text-xl mb-8 text-primary-100">
                Health-code compliant, food-safe cleaning services for Northwest Arkansas restaurants. 
                From dining rooms to commercial kitchens, we keep your establishment spotless and safe.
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
              title="Why Restaurants Trust Shreve Cleaning"
              subtitle="Specialized food service cleaning throughout Fayetteville, Bentonville, Rogers, and Springdale"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                    <benefit.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-neutral-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Health Code Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-neutral-900">
                  Health Code Compliance is Non-Negotiable
                </h2>
                <p className="text-neutral-600 mb-4">
                  Health inspections can make or break a restaurant. Our cleaning services are designed to 
                  help you maintain the highest standards and pass inspections with confidence:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Food-Contact Surfaces:</strong> Proper sanitization of prep tables, cutting boards, and equipment
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Floor Sanitation:</strong> Degreasing and cleaning to eliminate slip hazards and bacteria
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Restroom Standards:</strong> Spotless facilities that meet health code requirements
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Pest Prevention:</strong> Cleaning that eliminates food sources and hiding places
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Storage Areas:</strong> Clean dry storage, walk-ins, and receiving areas
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">
                  Cleanliness Impacts Your Success
                </h3>
                <p className="text-neutral-700 mb-4">
                  Restaurant cleanliness affects multiple aspects of your business:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <Star className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Customer reviews:</strong> Cleanliness is the #1 factor in online ratings</span>
                  </li>
                  <li className="flex items-start">
                    <Star className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Health scores:</strong> Better scores mean more customers</span>
                  </li>
                  <li className="flex items-start">
                    <Star className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Employee morale:</strong> Staff take pride in a clean kitchen</span>
                  </li>
                  <li className="flex items-start">
                    <Star className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Food safety:</strong> Clean environment reduces contamination risk</span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-white rounded border-l-4 border-primary-600">
                  <p className="text-sm italic text-neutral-700">
                    "Shreve Cleaning knows restaurants. They understand what health inspectors look for and 
                    make sure we're always ready. We've had perfect inspections since partnering with them."
                  </p>
                  <p className="text-xs text-neutral-600 mt-2">— Restaurant Owner, Fayetteville</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Comprehensive Restaurant Cleaning Services"
              subtitle="From front of house to back of house"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {services.map((service, index) => (
                <div key={index} className="flex items-start space-x-3 bg-neutral-50 p-4 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Restaurant Types Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Food Service Businesses We Serve"
              subtitle="Specialized cleaning for every dining concept"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurantTypes.map((type, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-semibold mb-2 text-neutral-900">{type.type}</h3>
                  <p className="text-neutral-600">{type.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Frequently Asked Questions"
              subtitle="Answers about restaurant cleaning services"
            />
            <FAQ items={faqs} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Keep Your Restaurant Spotless and Compliant
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Professional food service cleaning for Northwest Arkansas restaurants. Health-code compliant, 
              reliable, and thorough. Serving all of NWA.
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

