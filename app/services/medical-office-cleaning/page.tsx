import type { Metadata } from 'next';
import { Phone, CheckCircle, Shield, Clock, Award } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Medical Office Cleaning Services | Healthcare Facility Cleaning NWA',
  description: 'Professional medical office and healthcare facility cleaning services in Northwest Arkansas. HIPAA-compliant, infection-control focused cleaning for Fayetteville, Bentonville, Rogers medical practices.',
  keywords: 'medical office cleaning NWA, healthcare facility cleaning Arkansas, medical cleaning Fayetteville, doctor office cleaning Bentonville, dental office cleaning Rogers',
};

const benefits = [
  {
    icon: Shield,
    title: 'HIPAA Compliant',
    description: 'Full confidentiality and privacy protocols for patient protection'
  },
  {
    icon: CheckCircle,
    title: 'Infection Control',
    description: 'CDC-recommended disinfection for healthcare environments'
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'After-hours cleaning to avoid disrupting patient care'
  },
  {
    icon: Award,
    title: 'Trained Specialists',
    description: 'Healthcare cleaning certification and ongoing education'
  },
];

const services = [
  'Exam room disinfection and sanitization',
  'Waiting room and reception area cleaning',
  'Restroom sanitization and restocking',
  'Medical equipment surface cleaning',
  'Floor care and maintenance',
  'Window and glass cleaning',
  'Bio-hazard waste management protocols',
  'High-touch surface disinfection',
  'Surgical suite cleaning (if applicable)',
  'Laboratory and testing area cleaning',
  'Medical records area maintenance',
  'Break room and staff area cleaning',
];

const specializations = [
  {
    type: 'General Medical Practices',
    description: 'Family medicine, internal medicine, pediatrics, and specialty practices',
  },
  {
    type: 'Dental and Orthodontic Offices',
    description: 'Specialized cleaning for dental operatories and sterilization areas',
  },
  {
    type: 'Urgent Care Centers',
    description: 'High-volume cleaning and rapid turnaround for busy facilities',
  },
  {
    type: 'Veterinary Clinics',
    description: 'Animal-safe cleaning protocols and odor control',
  },
  {
    type: 'Chiropractic and Physical Therapy',
    description: 'Cleaning for treatment rooms and exercise areas',
  },
  {
    type: 'Mental Health Facilities',
    description: 'Discreet, trauma-informed cleaning practices',
  },
];

const faqs = [
  {
    question: 'Are your cleaners HIPAA trained?',
    answer: 'Yes, all staff undergo HIPAA training to ensure patient privacy and confidentiality. We understand the importance of protecting patient information and maintaining secure medical environments.'
  },
  {
    question: 'What disinfection protocols do you follow for medical offices?',
    answer: 'We follow CDC guidelines for healthcare facility cleaning, using EPA-registered hospital-grade disinfectants. We focus on high-touch surfaces, exam rooms, and patient areas with particular attention to infection control. Our protocols meet or exceed healthcare industry standards.'
  },
  {
    question: 'Can you clean during office hours or only after hours?',
    answer: 'We offer flexible scheduling to meet your needs. Most medical offices prefer after-hours cleaning to avoid disrupting patient care, but we can accommodate daytime cleaning if needed, working quietly around your schedule.'
  },
  {
    question: 'Do you handle bio-hazard waste?',
    answer: 'We follow proper protocols for contaminated waste containers and sharps disposal containers, but bio-hazard waste removal is typically handled by your specialized medical waste disposal company. We work in coordination with your waste management protocols.'
  },
  {
    question: 'What if we need emergency cleaning after a spill or contamination?',
    answer: 'We provide emergency response services for medical facilities. Call us immediately and we\'ll dispatch trained staff to handle the situation using appropriate infection control procedures.'
  },
  {
    question: 'How do you ensure infection control in our facility?',
    answer: 'We use color-coded microfiber systems to prevent cross-contamination, EPA-registered disinfectants with appropriate dwell times, and follow room-to-room cleaning protocols. Staff are trained in proper PPE use and hand hygiene. We also document our cleaning to maintain accountability.'
  },
];

export default function MedicalOfficeCleaningPage() {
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
                { label: 'Medical Office Cleaning', href: '/services/medical-office-cleaning' }
              ]}
            />
            <div className="max-w-3xl mt-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Medical Office & Healthcare Facility Cleaning
              </h1>
              <p className="text-xl mb-8 text-primary-100">
                HIPAA-compliant, infection-control focused cleaning services for medical practices 
                throughout Northwest Arkansas. Protect your patients and staff with professional healthcare cleaning.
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
              title="Why Choose Shreve Cleaning for Healthcare Facilities"
              subtitle="Specialized expertise in medical office cleaning throughout Fayetteville, Bentonville, Rogers, and Springdale"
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

        {/* Services Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Comprehensive Medical Office Cleaning Services"
              subtitle="Every detail matters in healthcare environments"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {services.map((service, index) => (
                <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Infection Control Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-neutral-900">
                  Healthcare-Grade Infection Control
                </h2>
                <p className="text-neutral-600 mb-4">
                  Medical offices require more than standard cleaning—they need rigorous infection control 
                  protocols that protect patients, staff, and visitors. Our healthcare cleaning specialists 
                  are trained in:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>CDC Guidelines:</strong> Following Centers for Disease Control recommendations for healthcare facility cleaning and disinfection
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>EPA-Registered Disinfectants:</strong> Hospital-grade products proven effective against pathogens including MRSA, C. diff, and viruses
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Color-Coded Systems:</strong> Microfiber cloths and mops designated by area to prevent cross-contamination
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Proper Dwell Time:</strong> Ensuring disinfectants remain on surfaces long enough to be effective
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>High-Touch Focus:</strong> Extra attention to doorknobs, light switches, exam tables, and other frequently touched surfaces
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">
                  Patient Safety is Our Priority
                </h3>
                <p className="text-neutral-700 mb-6">
                  We understand that your patients come to you for health and healing. A clean, sanitized 
                  environment is fundamental to patient safety and confidence in your practice.
                </p>
                <div className="bg-white p-6 rounded-lg border-l-4 border-primary-600">
                  <p className="text-neutral-800 italic mb-2">
                    "Shreve Cleaning understands healthcare. They're reliable, thorough, and respectful of 
                    patient privacy. Our office is always spotless and properly disinfected."
                  </p>
                  <p className="text-sm text-neutral-600">— Dr. Sarah Mitchell, Family Medicine, Bentonville</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specializations Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Healthcare Facilities We Serve"
              subtitle="Specialized cleaning for every type of medical practice"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specializations.map((spec, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-semibold mb-2 text-neutral-900">{spec.type}</h3>
                  <p className="text-neutral-600">{spec.description}</p>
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
              subtitle="Answers about medical office cleaning services"
            />
            <FAQ items={faqs} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Professional Healthcare Cleaning for Your NWA Medical Practice
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Protect your patients and staff with HIPAA-compliant, infection-control focused cleaning. 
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

