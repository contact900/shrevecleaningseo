import type { Metadata } from 'next';
import { Phone, CheckCircle, GraduationCap, Shield, Users, Heart } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQ from '@/components/seo/FAQ';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'School Cleaning Services | Educational Facility Cleaning NWA',
  description: 'Professional school and educational facility cleaning services in Northwest Arkansas. Safe, healthy environments for students and staff in Fayetteville, Bentonville, Rogers schools.',
  keywords: 'school cleaning NWA, educational facility cleaning Arkansas, school janitorial services Fayetteville, classroom cleaning Bentonville, school sanitization Rogers',
};

const benefits = [
  {
    icon: Shield,
    title: 'Student Safety First',
    description: 'Child-safe products and health-focused cleaning'
  },
  {
    icon: GraduationCap,
    title: 'Education Environment',
    description: 'Clean spaces that support learning and focus'
  },
  {
    icon: Heart,
    title: 'Illness Prevention',
    description: 'Reduce student and staff absences through proper sanitation'
  },
  {
    icon: Users,
    title: 'Background-Checked',
    description: 'All staff fully vetted for school environments'
  },
];

const services = [
  'Classroom cleaning and sanitization',
  'Cafeteria deep cleaning and food-safe sanitation',
  'Gymnasium and athletic facility cleaning',
  'Restroom sanitization and restocking',
  'Hallway and common area maintenance',
  'Library and media center cleaning',
  'Office and administrative space cleaning',
  'Entryway and lobby maintenance',
  'Locker room and athletic facility sanitation',
  'Science lab cleaning (specialized protocols)',
  'Auditorium and performance space cleaning',
  'Playground equipment sanitization',
];

const schoolTypes = [
  {
    type: 'Elementary Schools',
    description: 'Age-appropriate cleaning with extra safety focus for younger children',
  },
  {
    type: 'Middle & High Schools',
    description: 'Large-scale facilities with diverse spaces and high traffic',
  },
  {
    type: 'Private & Charter Schools',
    description: 'Customized cleaning to match your school\'s unique needs',
  },
  {
    type: 'Preschools & Daycare Centers',
    description: 'Ultra-safe, child-centered cleaning protocols',
  },
  {
    type: 'Universities & Colleges',
    description: 'Academic buildings, dorms, and campus facilities',
  },
  {
    type: 'Trade & Technical Schools',
    description: 'Specialized cleaning for workshop and lab environments',
  },
];

const faqs = [
  {
    question: 'Are your cleaning products safe for children?',
    answer: 'Absolutely. We use child-safe, non-toxic cleaning products that meet or exceed school safety standards. All products are EPA-approved and specifically chosen for educational environments. We avoid harsh chemicals that could pose risks to students or staff.'
  },
  {
    question: 'Are all your staff background-checked?',
    answer: 'Yes, every member of our team undergoes comprehensive background checks, drug screening, and training before working in schools. We understand the sacred trust placed in us when working with children, and we take safety and security seriously.'
  },
  {
    question: 'Can you work around school schedules and events?',
    answer: 'Yes! We provide flexible scheduling to accommodate school calendars. Most cleaning happens after hours when students have gone home, but we can also work during school breaks, handle summer deep cleaning, and adjust for special events, testing schedules, or other school needs.'
  },
  {
    question: 'How do you handle flu season and illness outbreaks?',
    answer: 'During flu season or illness outbreaks, we intensify our disinfection protocols, focusing on high-touch surfaces like doorknobs, light switches, water fountains, and desks. We use EPA-approved disinfectants proven effective against viruses and bacteria. We can also provide rapid response for classrooms with confirmed illness cases.'
  },
  {
    question: 'What about cafeteria cleaning and food safety?',
    answer: 'School cafeterias require food-safe sanitization. We use NSF-certified products and follow health department protocols for food service areas. This includes table sanitization, floor degreasing, equipment cleaning, and trash/recycling management—all meeting stringent food safety standards.'
  },
  {
    question: 'Do you handle summer deep cleaning projects?',
    answer: 'Yes! Summer is the perfect time for comprehensive deep cleaning, floor refinishing, carpet extraction, window cleaning, and other intensive projects. We work with schools to tackle big projects while students are on break, so facilities are fresh and ready for the new school year.'
  },
];

export default function SchoolCleaningPage() {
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
                { label: 'School Cleaning', href: '/services/school-cleaning' }
              ]}
            />
            <div className="max-w-3xl mt-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                School & Educational Facility Cleaning
              </h1>
              <p className="text-xl mb-8 text-primary-100">
                Child-safe, health-focused cleaning services for Northwest Arkansas schools. Create clean, 
                healthy learning environments that support student success and reduce illness.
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
              title="Why Schools Trust Shreve Cleaning"
              subtitle="Safe, reliable cleaning for educational facilities across Fayetteville, Bentonville, Rogers, and Springdale"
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

        {/* Impact Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-neutral-900">
                  Clean Schools = Healthy Students & Better Learning
                </h2>
                <p className="text-neutral-600 mb-4">
                  Research consistently shows that school cleanliness impacts student health, attendance, and academic performance:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Reduced illness:</strong> Proper cleaning and disinfection reduces student and staff sick days by up to 50%
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Better attendance:</strong> Healthy students attend more regularly, leading to better academic outcomes
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Improved focus:</strong> Clean, organized classrooms help students concentrate and learn
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Indoor air quality:</strong> Proper cleaning reduces allergens and improves breathing for asthmatic students
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">
                      <strong>Parent confidence:</strong> Parents trust schools that maintain clean, safe environments
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-neutral-900">
                  Specialized School Cleaning Protocols
                </h3>
                <p className="text-neutral-700 mb-4">
                  Schools require specialized cleaning approaches:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <GraduationCap className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>High-touch focus:</strong> Doorknobs, desks, water fountains, and shared equipment cleaned multiple times daily</span>
                  </li>
                  <li className="flex items-start">
                    <GraduationCap className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Restroom attention:</strong> Multiple cleanings per day for heavily-used student restrooms</span>
                  </li>
                  <li className="flex items-start">
                    <GraduationCap className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Floor care:</strong> Durable floor maintenance that withstands heavy student traffic</span>
                  </li>
                  <li className="flex items-start">
                    <GraduationCap className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Seasonal deep cleaning:</strong> Summer projects to refresh facilities for the new school year</span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-white rounded border-l-4 border-primary-600">
                  <p className="text-sm italic text-neutral-700">
                    "Shreve Cleaning has been instrumental in keeping our school healthy. Our illness-related 
                    absences have decreased noticeably, and parents constantly comment on how clean our building is."
                  </p>
                  <p className="text-xs text-neutral-600 mt-2">— Principal, NWA Elementary School</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Comprehensive School Cleaning Services"
              subtitle="Every area of your educational facility"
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

        {/* School Types Section */}
        <section className="py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Educational Facilities We Serve"
              subtitle="Specialized cleaning for every type of school"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schoolTypes.map((type, index) => (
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
              subtitle="Answers about school cleaning services"
            />
            <FAQ items={faqs} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Create Healthy Learning Environments for Your Students
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Professional, child-safe school cleaning that supports student health and academic success. 
              Serving Northwest Arkansas schools.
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

