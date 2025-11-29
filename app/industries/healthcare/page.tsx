import type { Metadata } from 'next';
import { Phone, CheckCircle, Shield, Heart, Activity } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Healthcare Facility Cleaning Services NWA | Medical Cleaning Arkansas',
  description: 'HIPAA-compliant healthcare facility cleaning in Northwest Arkansas. Medical offices, clinics, dental practices, and healthcare cleaning services in Fayetteville, Bentonville, Rogers.',
  keywords: 'healthcare facility cleaning NWA, medical office cleaning Arkansas, healthcare cleaning Fayetteville, clinic cleaning Bentonville, medical cleaning Rogers',
};

const facilities = [
  'Medical Offices & Clinics',
  'Dental & Orthodontic Practices',
  'Urgent Care Centers',
  'Physical Therapy Facilities',
  'Chiropractic Offices',
  'Mental Health Clinics',
  'Veterinary Clinics',
  'Outpatient Surgery Centers',
  'Diagnostic Labs',
  'Specialty Medical Practices',
];

const faqs = [
  {
    question: 'How do you ensure HIPAA compliance in healthcare cleaning?',
    answer: 'All staff undergo HIPAA training and sign confidentiality agreements. We understand patient privacy requirements and maintain strict protocols around patient information, charts, and records. Our team is trained to work discreetly and professionally in healthcare environments.'
  },
  {
    question: 'What disinfection protocols do you use for healthcare facilities?',
    answer: 'We follow CDC guidelines using EPA-registered hospital-grade disinfectants proven effective against healthcare-associated pathogens including MRSA, C. difficile, and various viruses. We use color-coded microfiber systems to prevent cross-contamination and follow proper dwell times for maximum effectiveness.'
  },
  {
    question: 'Can you clean during patient care hours?',
    answer: 'While most healthcare facilities prefer after-hours cleaning to avoid disruption, we can provide daytime cleaning services if needed. We work quietly and efficiently, respecting patient care activities and maintaining professional boundaries.'
  },
];

export default function HealthcarePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs 
            items={[
              { label: 'Industries', href: '/industries' },
              { label: 'Healthcare', href: '/industries/healthcare' }
            ]}
          />
          <div className="max-w-3xl mt-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Healthcare Facility Cleaning Services
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              HIPAA-compliant, infection-control focused cleaning for Northwest Arkansas healthcare facilities. 
              Protect your patients and staff with professional medical facility cleaning.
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
          <SectionHeading title="Why Healthcare Facilities Need Specialized Cleaning" />
          <div className="grid lg:grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Infection Control</h3>
              <p className="text-neutral-600">CDC-recommended protocols to prevent healthcare-associated infections and protect vulnerable patients.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Patient Safety</h3>
              <p className="text-neutral-600">Safe, non-toxic products and procedures that prioritize patient health and recovery.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Regulatory Compliance</h3>
              <p className="text-neutral-600">HIPAA compliance, OSHA standards, and health department requirements all met.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Healthcare Facilities We Serve" subtitle="Specialized cleaning for every medical environment" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {facilities.map((facility, index) => (
              <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Related Services</h2>
            <p className="text-neutral-700 mb-6">Explore our specialized medical facility cleaning services:</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services/medical-office-cleaning" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
                Medical Office Cleaning →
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

      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Healthcare Cleaning for NWA Medical Facilities</h2>
          <p className="text-xl mb-8 text-primary-100">HIPAA-compliant, infection-control cleaning throughout Northwest Arkansas.</p>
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

