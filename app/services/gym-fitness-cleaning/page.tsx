import type { Metadata } from 'next';
import { Phone, CheckCircle, Dumbbell, Shield, Sparkles, Users } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Gym & Fitness Center Cleaning Services | Health Club Cleaning NWA',
  description: 'Professional gym and fitness center cleaning services in Northwest Arkansas. Specialized sanitation for gyms, health clubs, and fitness facilities in Bentonville, Rogers, Fayetteville.',
  keywords: 'gym cleaning NWA, fitness center cleaning Arkansas, health club cleaning Bentonville, gym sanitation Rogers, fitness facility cleaning Fayetteville',
};

const benefits = [
  {
    icon: Shield,
    title: 'Health-Focused',
    description: 'Prevent illness transmission with rigorous sanitization'
  },
  {
    icon: Dumbbell,
    title: 'Equipment Expertise',
    description: 'Safe cleaning for cardio and strength equipment'
  },
  {
    icon: Users,
    title: 'Member Satisfaction',
    description: 'Clean facilities keep members coming back'
  },
  {
    icon: Sparkles,
    title: 'Odor Control',
    description: 'Fresh, welcoming environment always'
  },
];

const services = [
  'Cardio and strength equipment wiping and sanitization',
  'Locker room and shower deep cleaning',
  'Floor disinfection and maintenance',
  'Mirror and glass cleaning',
  'Free weight area sanitization',
  'Group fitness studio cleaning',
  'Restroom sanitization and restocking',
  'Reception and lobby maintenance',
  'Sauna and steam room cleaning',
  'Pool deck and aquatic area cleaning',
  'Towel service area organization',
  'High-touch surface disinfection (door handles, light switches)',
];

const facilityTypes = [
  {
    type: 'Commercial Gyms',
    description: '24-hour fitness centers, national chains, and independent gyms',
  },
  {
    type: 'Boutique Studios',
    description: 'Yoga, Pilates, spin, CrossFit, and specialty fitness studios',
  },
  {
    type: 'University & College Rec Centers',
    description: 'Large-scale campus fitness facilities',
  },
  {
    type: 'Corporate Fitness Centers',
    description: 'Employee wellness facilities in office buildings',
  },
  {
    type: 'Physical Therapy & Rehab',
    description: 'Clinical exercise facilities with health standards',
  },
  {
    type: 'Martial Arts & Combat Sports',
    description: 'MMA gyms, boxing clubs, martial arts studios',
  },
];

const faqs = [
  {
    question: 'How do you handle equipment cleaning without damaging electronics?',
    answer: 'We use gym-equipment-safe disinfectants and microfiber cloths specifically designed for fitness equipment. Our staff are trained to clean around electronics, displays, and sensitive components safely. We follow manufacturer guidelines to protect your investment in equipment.'
  },
  {
    question: 'Can you clean while our gym is open?',
    answer: 'Yes! Many gyms need cleaning during operating hours due to 24-hour schedules. We can provide mid-day touch-ups during slower hours and comprehensive cleaning during off-peak times. We work efficiently to minimize member disruption.'
  },
  {
    question: 'What about locker rooms and showers?',
    answer: 'Locker rooms and showers require specialized sanitation. We use hospital-grade disinfectants to combat bacteria, fungi, and viruses that thrive in moist environments. We pay special attention to floors, drains, benches, and all surfaces where moisture accumulates.'
  },
  {
    question: 'How do you control gym odors?',
    answer: 'Gym odor control requires more than air fresheners. We eliminate odor sources through deep cleaning, proper disinfection, floor care that removes embedded bacteria, and ventilation area maintenance. Fresh air quality, not masked odors, is the result.'
  },
  {
    question: 'Do you provide wipes or supplies for member equipment wiping?',
    answer: 'We can stock member wipe stations as part of our service. This includes refilling dispensers and ensuring members have what they need for quick equipment wipes between uses. This member-participation keeps equipment cleaner between our professional cleanings.'
  },
  {
    question: 'What about high-traffic areas that get dirty quickly?',
    answer: 'High-traffic areas like entrance mats, free weight zones, and cardio areas need frequent attention. We can provide multiple daily touch-ups for these areas while providing comprehensive cleaning during slower periods. Custom schedules match your gym\'s unique traffic patterns.'
  },
];

export default function GymFitnessCleaningPage() {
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
                { label: 'Gym & Fitness Cleaning', href: '/services/gym-fitness-cleaning' }
              ]}
            />
            <div className="max-w-3xl mt-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Gym & Fitness Center Cleaning Services
              </h1>
              <p className="text-xl mb-8 text-accent-100">
                Specialized cleaning and sanitization for Northwest Arkansas gyms and fitness facilities. 
                Keep your members healthy and satisfied with professional fitness center cleaning.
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
              title="Why Gyms Choose Shreve Cleaning"
              subtitle="Specialized fitness facility cleaning in Bentonville, Rogers, Fayetteville, and Springdale"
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
                  Clean Gyms Build Loyalty and Trust
                </h2>
                <p className="text-neutral-600 mb-4">
                  Fitness facility cleanliness directly impacts member satisfaction, retention, and your reputation:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Member retention:</strong> 73% of gym members say cleanliness affects whether they renew
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Health concerns:</strong> Post-pandemic, members are more aware of hygiene than ever
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Online reviews:</strong> Cleanliness is the #1 mentioned factor in gym reviews
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Illness prevention:</strong> Proper sanitation reduces member illness and absences
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Premium positioning:</strong> Clean facilities justify higher membership fees
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-accent-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">
                  The Fitness Facility Cleaning Challenge
                </h3>
                <p className="text-neutral-700 mb-4">
                  Gyms face unique cleaning challenges:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <Dumbbell className="w-5 h-5 text-accent-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Sweat and moisture:</strong> Constant humidity creates bacteria breeding grounds</span>
                  </li>
                  <li className="flex items-start">
                    <Dumbbell className="w-5 h-5 text-accent-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>High-touch equipment:</strong> Hundreds of people touching the same surfaces daily</span>
                  </li>
                  <li className="flex items-start">
                    <Dumbbell className="w-5 h-5 text-accent-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Locker room bacteria:</strong> Warm, moist environments harbor pathogens</span>
                  </li>
                  <li className="flex items-start">
                    <Dumbbell className="w-5 h-5 text-accent-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>24/7 operations:</strong> Limited downtime for deep cleaning</span>
                  </li>
                  <li className="flex items-start">
                    <Dumbbell className="w-5 h-5 text-accent-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Odor management:</strong> Persistent smells from sweat, rubber, and humidity</span>
                  </li>
                </ul>
                <p className="mt-4 text-neutral-700">
                  We understand these challenges and have specialized solutions for fitness environments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Comprehensive Gym Cleaning Services"
              subtitle="Every area of your fitness facility"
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

        {/* Facility Types Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Fitness Facilities We Serve"
              subtitle="Specialized cleaning for every fitness concept"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {facilityTypes.map((type, index) => (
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
              subtitle="Answers about gym and fitness center cleaning"
            />
            <FAQ items={faqs} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Keep Your Fitness Facility Clean, Healthy, and Thriving
            </h2>
            <p className="text-xl mb-8 text-accent-100">
              Professional gym cleaning that keeps members happy and healthy. Serving all of Northwest Arkansas.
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

