import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle, MapPin, Building2, Calendar, Ruler } from 'lucide-react';
import Button from '@/components/ui/Button';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import Link from 'next/link';
import { caseStudies, getCaseStudyBySlug } from '@/lib/caseStudies';

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = getCaseStudyBySlug(params.slug);
  
  if (!study) {
    return {
      title: 'Case Study Not Found',
    };
  }

  return {
    title: `${study.client} Case Study | Shreve Cleaning NWA`,
    description: `${study.challenge.substring(0, 155)}...`,
    keywords: `${study.industry} cleaning case study, ${study.location} commercial cleaning, Shreve Cleaning success story`,
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs 
            items={[
              { name: 'Case Studies', href: '/case-studies' },
              { name: study.client, href: `/case-studies/${study.slug}` }
            ]}
          />
          <div className="mt-8">
            <div className="inline-block bg-white/20 text-white text-sm font-semibold px-4 py-1 rounded-full mb-4">
              {study.industry}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {study.client}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-primary-100">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                {study.location}
              </div>
              {study.facilitySize && (
                <div className="flex items-center">
                  <Ruler className="w-5 h-5 mr-2" />
                  {study.facilitySize}
                </div>
              )}
              {study.timeline && (
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  {study.timeline}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* The Challenge */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <Building2 className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-neutral-900">The Challenge</h2>
            </div>
            <p className="text-lg text-neutral-700 leading-relaxed">
              {study.challenge}
            </p>
          </div>

          {/* The Solution */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <CheckCircle className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-neutral-900">Our Solution</h2>
            </div>
            <p className="text-lg text-neutral-700 leading-relaxed">
              {study.solution}
            </p>
          </div>

          {/* Services Provided */}
          <div className="mb-12 bg-primary-50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Services Provided</h3>
            <div className="flex flex-wrap gap-2">
              {study.services.map((service, index) => (
                <span
                  key={index}
                  className="bg-white text-primary-700 px-4 py-2 rounded-full text-sm font-medium border border-primary-200"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">The Results</h2>
            <div className="bg-neutral-50 rounded-lg p-8">
              <ul className="space-y-4">
                {study.results.map((result, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-lg text-neutral-700">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Testimonial */}
          {study.testimonial && (
            <div className="mb-12">
              <div className="bg-primary-600 text-white rounded-lg p-8">
                <div className="text-5xl mb-4 opacity-50">"</div>
                <p className="text-xl mb-6 italic leading-relaxed">
                  {study.testimonial.quote}
                </p>
                <div className="flex items-center">
                  <div>
                    <p className="font-bold">{study.testimonial.author}</p>
                    <p className="text-primary-100">{study.testimonial.title}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CTA Box */}
          <div className="bg-neutral-100 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-neutral-900 mb-4">
              Ready for Similar Results?
            </h3>
            <p className="text-neutral-700 mb-6">
              Let Shreve Cleaning transform your Northwest Arkansas facility with professional, 
              reliable commercial cleaning services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                href="tel:479-445-3613" 
                variant="primary" 
                className="inline-flex items-center justify-center text-lg px-8 py-4"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call (479) 445-3613
              </Button>
              <Button 
                href="/contact" 
                variant="secondary" 
                className="text-lg px-8 py-4"
              >
                Get Free Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">More Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies
              .filter(s => s.slug !== study.slug)
              .slice(0, 3)
              .map((relatedStudy) => (
                <Link
                  key={relatedStudy.slug}
                  href={`/case-studies/${relatedStudy.slug}`}
                  className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-xs font-semibold text-primary-600 mb-2">
                    {relatedStudy.industry}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {relatedStudy.client}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                    {relatedStudy.challenge}
                  </p>
                  <span className="text-primary-600 font-semibold hover:underline">
                    Read More →
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}

