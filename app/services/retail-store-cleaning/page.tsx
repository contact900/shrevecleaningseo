import type { Metadata } from 'next';
import { Phone, CheckCircle, ShoppingBag, Clock, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Retail Store Cleaning Services | Commercial Retail Cleaning NWA',
  description: 'Professional retail store and shopping center cleaning services in Northwest Arkansas. Keep your Bentonville, Rogers, or Fayetteville retail space spotless and inviting for customers.',
  keywords: 'retail store cleaning NWA, retail cleaning Bentonville, shopping center cleaning Rogers, store cleaning Fayetteville, retail janitorial services Arkansas',
};

const benefits = [
  {
    icon: ShoppingBag,
    title: 'Customer-Ready',
    description: 'Always clean and inviting for your shoppers'
  },
  {
    icon: Clock,
    title: 'Flexible Hours',
    description: 'Before opening, after closing, or overnight'
  },
  {
    icon: Sparkles,
    title: 'Detail-Focused',
    description: 'Every corner spotless, every surface gleaming'
  },
  {
    icon: CheckCircle,
    title: 'Reliable Service',
    description: 'Consistent quality you can count on daily'
  },
];

const services = [
  'Sales floor cleaning and maintenance',
  'Display and fixture dusting',
  'Window and glass cleaning (interior/exterior)',
  'Dressing room and fitting area sanitization',
  'Restroom cleaning and restocking',
  'Checkout counter and POS area cleaning',
  'Floor care (vacuum, mop, polish)',
  'Entryway and vestibule maintenance',
  'Stock room and back office cleaning',
  'Break room sanitization',
  'Trash removal and recycling',
  'High-touch surface disinfection',
];

const retailTypes = [
  {
    type: 'Clothing & Apparel Stores',
    description: 'Boutiques, department stores, and fashion retailers',
  },
  {
    type: 'Grocery & Convenience Stores',
    description: 'Food retail with specialized sanitation needs',
  },
  {
    type: 'Shopping Centers & Malls',
    description: 'Common areas, food courts, and individual stores',
  },
  {
    type: 'Specialty Retail',
    description: 'Electronics, home goods, sporting goods, and more',
  },
  {
    type: 'Salons & Spas',
    description: 'Beauty and wellness retail with health code compliance',
  },
  {
    type: 'Auto Dealerships',
    description: 'Showrooms, service areas, and customer lounges',
  },
];

const faqs = [
  {
    question: 'Can you clean while our store is open?',
    answer: 'We can accommodate your schedule! Many retail clients prefer after-hours or early morning cleaning so customers don\'t see equipment or processes. However, we can also provide daytime cleaning for less busy hours, working discreetly to minimize customer impact.'
  },
  {
    question: 'How do you handle holiday and seasonal rushes?',
    answer: 'We understand retail peaks during holidays and sales events. We can increase cleaning frequency during busy seasons, provide additional services like mid-day touchups, and ensure your store stays pristine when foot traffic is highest.'
  },
  {
    question: 'What about window and glass display cleaning?',
    answer: 'Crystal-clear windows and displays are essential for retail. We include interior window and glass display cleaning in regular service, and offer exterior window cleaning as needed. Your storefront will always shine and attract customers.'
  },
  {
    question: 'Can you handle spills and accidents during store hours?',
    answer: 'Yes! We can provide emergency response for spills, accidents, or messes during business hours. A quick response keeps your store safe and presentable for customers.'
  },
  {
    question: 'Do you work with retail chains or franchises?',
    answer: 'Absolutely. We have experience servicing both independent retailers and franchise locations, and can work within corporate cleaning standards and specifications.'
  },
  {
    question: 'What about specialized retail like food or beauty products?',
    answer: 'We tailor our cleaning to your retail type. Food retail receives food-safe sanitization, beauty retail gets appropriate product-residue care, and we adjust our approach to meet health department and industry standards for your specific retail category.'
  },
];

export default function RetailStoreCleaningPage() {
  return (
    <>
      <SchemaMarkup schema={localBusinessSchema} />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-accent-600 to-accent-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs 
              items={[
                { label: 'Services', href: '/services' },
                { label: 'Retail Store Cleaning', href: '/services/retail-store-cleaning' }
              ]}
            />
            <div className="max-w-3xl mt-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Retail Store & Shopping Center Cleaning
              </h1>
              <p className="text-xl mb-8 text-accent-100">
                Professional retail cleaning services that keep your Northwest Arkansas store spotless, 
                inviting, and ready for customers. First impressions matter—make yours count.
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
              title="Why Retail Stores Choose Shreve Cleaning"
              subtitle="Serving retail businesses throughout Bentonville, Rogers, Fayetteville, and Springdale"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 text-accent-600 rounded-full mb-4">
                    <benefit.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-neutral-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-neutral-900">
                  Clean Stores Drive Sales
                </h2>
                <p className="text-neutral-600 mb-4">
                  Studies show that store cleanliness directly impacts customer behavior and your bottom line:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>75% of customers</strong> say they've left a store due to cleanliness concerns
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Clean stores increase dwell time:</strong> Customers stay longer and browse more when the environment is pleasant
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Positive reviews mention cleanliness:</strong> Clean stores get better online ratings and word-of-mouth
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Employee morale improves:</strong> Staff take pride in a well-maintained store
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Brand image strengthens:</strong> Cleanliness reinforces your commitment to quality
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-accent-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">
                  The Shreve Cleaning Retail Difference
                </h3>
                <p className="text-neutral-700 mb-4">
                  We understand retail. Your store is your brand's physical presence—every detail matters. 
                  Our retail cleaning specialists know:
                </p>
                <ul className="space-y-2 text-neutral-700">
                  <li>• When to clean without disrupting customers</li>
                  <li>• How to handle high-traffic areas that need constant attention</li>
                  <li>• The importance of spotless windows and displays</li>
                  <li>• Fitting rooms and restrooms are customer touchpoints</li>
                  <li>• Your brand standards must be maintained</li>
                </ul>
                <div className="mt-6 p-4 bg-white rounded border-l-4 border-accent-600">
                  <p className="text-sm italic text-neutral-700">
                    "Since partnering with Shreve Cleaning, our customer comments about store cleanliness 
                    have been overwhelmingly positive. It's made a real difference."
                  </p>
                  <p className="text-xs text-neutral-600 mt-2">— Store Manager, Bentonville Retail Center</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Comprehensive Retail Cleaning Services"
              subtitle="Every area of your store, from front to back"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {services.map((service, index) => (
                <div key={index} className="flex items-start space-x-3 bg-neutral-50 p-4 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Retail Types Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Retail Businesses We Serve"
              subtitle="Specialized cleaning for every retail type"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {retailTypes.map((type, index) => (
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
              subtitle="Answers about retail store cleaning services"
            />
            <FAQ items={faqs} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Elevate Your Retail Space?
            </h2>
            <p className="text-xl mb-8 text-accent-100">
              Professional retail cleaning that keeps customers coming back. Serving all of Northwest Arkansas.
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

