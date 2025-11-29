import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Construction Cleanup Services Northwest Arkansas | Post-Construction Cleaning',
  description: 'Professional post-construction cleanup services in Northwest Arkansas. Move-in ready cleaning for new construction and renovations in Fayetteville, Bentonville, Rogers, Springdale. Call (479) 445-3613.',
  keywords: ['construction cleanup NWA', 'post-construction cleaning Northwest Arkansas', 'construction cleaning Bentonville', 'renovation cleanup Fayetteville', 'builders cleanup Rogers'],
};

const services = [
  'Dust and debris removal',
  'Window and glass cleaning',
  'Floor cleaning and protection removal',
  'Paint splatter and residue removal',
  'Fixture and surface cleaning',
  'Cabinet and countertop cleaning',
  'Bathroom and kitchen deep cleaning',
  'Baseboard and trim cleaning',
  'Light fixture and ceiling fan cleaning',
  'Final walk-through preparation',
];

export default function ConstructionCleanupPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Construction Cleanup Services in Northwest Arkansas
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8">
              Professional post-construction cleaning to transform your new or renovated space into a move-in ready facility across Fayetteville, Bentonville, Rogers, and Springdale
            </p>
            <a
              href="tel:4794453613"
              className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <FaPhone />
              <span>Call (479) 445-3613</span>
            </a>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="From Construction Site to Move-In Ready"
              className="mb-12"
            />
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                Construction and renovation projects leave behind a significant mess—dust, debris, paint splatters, 
                and materials that need thorough cleaning before a space is ready for occupancy. Shreve Cleaning 
                specializes in post-construction cleanup throughout Northwest Arkansas, helping contractors, property 
                managers, and business owners prepare their spaces for use.
              </p>
              <p>
                Whether you've completed a new commercial building in Bentonville, renovated an office in Fayetteville, 
                or expanded a warehouse in Rogers, our experienced team has the tools and expertise to handle the 
                toughest post-construction cleaning jobs. We'll have your space spotless and ready for tenants, 
                employees, or customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Our Construction Cleanup Services Include"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <div key={service} className="flex items-start space-x-3">
                  <FaCheckCircle className="text-green-600 text-xl mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Three Phases of Construction Cleanup"
              className="mb-12"
            />
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Phase 1: Rough Clean</h3>
                <p className="text-gray-700">
                  During the construction process, we can provide rough cleaning to remove debris, sweep floors, and 
                  maintain a safer work environment. This service helps contractors keep the job site organized and 
                  reduces the final cleanup workload.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Phase 2: Light Clean</h3>
                <p className="text-gray-700">
                  After major construction is complete but before final touches, we perform a thorough cleaning to 
                  remove construction dust, clean surfaces, and prepare the space for finishing work. This makes it 
                  easier for contractors to complete their final tasks in a clean environment.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Phase 3: Final Clean</h3>
                <p className="text-gray-700">
                  Our comprehensive final cleaning makes your space move-in ready. We clean every surface, remove all 
                  stickers and protective materials, polish fixtures, clean windows inside and out, and ensure the 
                  space is pristine for occupancy or final inspection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Why Contractors and Builders Choose Shreve Cleaning"
              className="mb-12"
            />
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Construction Cleaning Expertise</h3>
                <p className="text-gray-700">
                  Post-construction cleaning requires specialized knowledge and equipment. Our team understands the 
                  unique challenges of construction cleanup and uses professional-grade tools and techniques to deliver 
                  exceptional results throughout Northwest Arkansas.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Fast Turnaround Times</h3>
                <p className="text-gray-700">
                  We understand that construction delays are costly. That's why we offer quick turnaround times to 
                  help you meet deadlines and move-in dates. Our efficient team can handle projects of any size in 
                  Fayetteville, Bentonville, Rogers, Springdale, and throughout NWA.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Reliable for Repeat Business</h3>
                <p className="text-gray-700">
                  Many contractors and property managers rely on us for all their post-construction cleaning needs. 
                  We deliver consistent, high-quality results that help you impress your clients and ensure successful 
                  project completions. Let us be your trusted partner for construction cleanup in Northwest Arkansas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Make Your Project Move-In Ready
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Get a free quote for construction cleanup services in Northwest Arkansas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:4794453613"
              className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <FaPhone />
              <span>Call (479) 445-3613</span>
            </a>
            <Button href="/contact" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
              Request a Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

