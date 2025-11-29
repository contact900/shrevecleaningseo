import type { Metadata } from 'next';
import { Phone, Building2, TrendingUp, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import Link from 'next/link';
import { caseStudies } from '@/lib/caseStudies';

export const metadata: Metadata = {
  title: 'Case Studies | Real Results from Shreve Cleaning NWA',
  description: 'See real results from Shreve Cleaning commercial cleaning services in Northwest Arkansas. Case studies from Bentonville, Fayetteville, Rogers, and Springdale businesses.',
  keywords: 'commercial cleaning case studies NWA, cleaning results Arkansas, Shreve Cleaning success stories, Bentonville cleaning results',
};

const industryColors: Record<string, string> = {
  'Healthcare': 'bg-blue-100 text-blue-800',
  'Manufacturing & Industrial': 'bg-orange-100 text-orange-800',
  'Corporate Office': 'bg-purple-100 text-purple-800',
  'Faith Facility': 'bg-green-100 text-green-800',
  'Retail': 'bg-pink-100 text-pink-800',
  'Education': 'bg-yellow-100 text-yellow-800',
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Real Results for Northwest Arkansas Businesses
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              See how Shreve Cleaning has helped businesses throughout Fayetteville, Bentonville, Rogers, 
              and Springdale achieve cleaner facilities, happier teams, and better results.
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
                Start Your Success Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">150+</div>
              <div className="text-neutral-600">Satisfied Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">99.8%</div>
              <div className="text-neutral-600">On-Time Performance</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">4.9/5</div>
              <div className="text-neutral-600">Average Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Success Stories from NWA Businesses"
            subtitle="Real challenges, real solutions, real results"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all border border-neutral-200 hover:border-primary-300 overflow-hidden group"
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${industryColors[study.industry] || 'bg-neutral-100 text-neutral-800'}`}>
                          {study.industry}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                        {study.client}
                      </h3>
                      <p className="text-sm text-neutral-500">{study.location}</p>
                    </div>
                    <Building2 className="w-8 h-8 text-neutral-400 group-hover:text-primary-600 transition-colors" />
                  </div>

                  {/* Challenge Preview */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-neutral-900 mb-2">The Challenge:</h4>
                    <p className="text-neutral-600 line-clamp-2">{study.challenge}</p>
                  </div>

                  {/* Key Results */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-neutral-900 mb-2 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2 text-primary-600" />
                      Key Results:
                    </h4>
                    <ul className="space-y-1">
                      {study.results.slice(0, 3).map((result, index) => (
                        <li key={index} className="text-sm text-neutral-600 flex items-start">
                          <CheckCircle className="w-4 h-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer */}
                  <div className="pt-4 border-t flex items-center justify-between">
                    <div className="text-sm text-neutral-500">
                      {study.facilitySize && <span>{study.facilitySize}</span>}
                    </div>
                    <span className="text-primary-600 font-semibold group-hover:underline">
                      Read Full Story →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Write Your Own Success Story?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Let Shreve Cleaning transform your Northwest Arkansas facility with professional, 
            reliable commercial cleaning services.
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
  );
}

