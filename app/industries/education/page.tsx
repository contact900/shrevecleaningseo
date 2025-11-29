import type { Metadata } from 'next';
import { Phone, CheckCircle, GraduationCap, Users, BookOpen } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Education Facility Cleaning Services NWA | School Cleaning Arkansas',
  description: 'Professional school and education facility cleaning in Northwest Arkansas. Safe, healthy cleaning for schools, universities, and educational institutions in Fayetteville, Bentonville, Rogers.',
  keywords: 'education facility cleaning NWA, school cleaning Arkansas, university cleaning Fayetteville, school janitorial Bentonville, educational cleaning Rogers',
};

const facilities = [
  'Elementary Schools',
  'Middle & High Schools',
  'Universities & Colleges',
  'Preschools & Daycare Centers',
  'Charter & Private Schools',
  'Trade & Technical Schools',
  'Training Centers',
  'Campus Recreation Centers',
  'University Libraries',
  'Student Housing & Dorms',
];

const faqs = [
  {
    question: 'Are your products safe for children and students?',
    answer: 'Absolutely. We use only child-safe, non-toxic cleaning products that meet stringent educational facility standards. All products are EPA-approved and specifically selected for school environments where children spend their days.'
  },
  {
    question: 'How do you handle school schedules and events?',
    answer: 'We work flexibly around your academic calendar. Most cleaning occurs after school hours, but we can accommodate early morning, evening, weekend, or school break schedules. We adjust for testing periods, sporting events, performances, and other special school activities.'
  },
  {
    question: 'Can you provide summer deep cleaning services?',
    answer: 'Yes! Summer break is ideal for comprehensive deep cleaning, floor refinishing, carpet extraction, window cleaning, and other intensive projects. We help schools refresh facilities so they\'re spotless and ready for students\' return in the fall.'
  },
];

export default function EducationPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-accent-600 to-accent-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs 
            items={[
              { label: 'Industries', href: '/industries' },
              { label: 'Education', href: '/industries/education' }
            ]}
          />
          <div className="max-w-3xl mt-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Education Facility Cleaning Services
            </h1>
            <p className="text-xl mb-8 text-accent-100">
              Child-safe, health-focused cleaning for Northwest Arkansas schools and educational institutions. 
              Create clean, healthy learning environments that support student success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="tel:479-445-3613" variant="secondary" size="lg" className="inline-flex items-center justify-center">
                <Phone className="mr-2 h-5 w-5" />
                Call (479) 445-3613
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
                Request Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why Educational Facilities Need Specialized Cleaning" />
          <div className="grid lg:grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 text-accent-600 rounded-full mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Student Health</h3>
              <p className="text-neutral-600">Proper cleaning reduces illness transmission, improving attendance and academic performance.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 text-accent-600 rounded-full mb-4">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Learning Environment</h3>
              <p className="text-neutral-600">Clean, organized spaces help students focus, learn, and thrive academically.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-100 text-accent-600 rounded-full mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safety & Compliance</h3>
              <p className="text-neutral-600">Child-safe products and protocols that meet educational facility standards and regulations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Educational Facilities We Serve" subtitle="Specialized cleaning for every learning environment" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {facilities.map((facility, index) => (
              <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Related Services</h2>
            <p className="text-neutral-700 mb-6">Explore our specialized education facility cleaning services:</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services/school-cleaning" className="text-accent-600 hover:text-accent-700 font-semibold hover:underline">
                School Cleaning Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Frequently Asked Questions" />
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="py-16 bg-accent-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Education Facility Cleaning for NWA Schools</h2>
          <p className="text-xl mb-8 text-accent-100">Child-safe, reliable cleaning throughout Northwest Arkansas.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="tel:479-445-3613" variant="secondary" size="lg" className="inline-flex items-center justify-center">
              <Phone className="mr-2 h-5 w-5" />
              Call (479) 445-3613
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              Get Free Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

