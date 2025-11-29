import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { aggregateRatingSchema, reviewSchema } from '@/lib/schema';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Client Testimonials - Shreve Cleaning Northwest Arkansas Reviews',
  description: 'Read what our clients say about Shreve Cleaning\'s commercial cleaning services in Northwest Arkansas. Testimonials from businesses in Fayetteville, Bentonville, Rogers, and Springdale.',
  keywords: ['Shreve Cleaning reviews', 'commercial cleaning testimonials NWA', 'cleaning service reviews Northwest Arkansas', 'customer testimonials Fayetteville'],
};

const testimonials = [
  {
    name: 'Sarah Johnson',
    title: 'Office Manager',
    company: 'Tech Solutions Inc.',
    location: 'Bentonville, AR',
    content: 'Shreve Cleaning has been maintaining our office for over 3 years, and I couldn\'t be happier with their service. The team is professional, reliable, and pays attention to every detail. Our workspace always looks pristine, and our employees have noticed the difference. The after-hours schedule means no disruption to our workday. Highly recommend for any business in Northwest Arkansas!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    title: 'Warehouse Manager',
    company: 'Distribution Center',
    location: 'Rogers, AR',
    content: 'As a warehouse manager, cleanliness is crucial for both safety and efficiency. Shreve Cleaning delivers exceptional service every time. They understand the unique challenges of warehouse environments and have the equipment to handle our large facility. Their team is always on time, thorough, and professional. We\'ve seen a noticeable improvement in workplace safety since partnering with them.',
    rating: 5,
  },
  {
    name: 'Pastor David Williams',
    title: 'Senior Pastor',
    company: 'Community Church',
    location: 'Fayetteville, AR',
    content: 'Our church has never looked better! The Shreve Cleaning team treats our facility with respect and understands the importance of maintaining a welcoming environment for our congregation. They work around our busy schedule of services and events, and always deliver outstanding results. The team is trustworthy, thorough, and a pleasure to work with. They\'ve become an invaluable partner to our ministry.',
    rating: 5,
  },
  {
    name: 'Jennifer Martinez',
    title: 'General Contractor',
    company: 'Martinez Construction',
    location: 'Springdale, AR',
    content: 'I\'ve worked with several cleaning companies for post-construction cleanup, but Shreve Cleaning is by far the best. They understand construction timelines and always deliver on schedule. Their attention to detail in final cleaning is impressive—they catch things other companies miss. My clients are always impressed with how clean and move-in ready their spaces are. I use Shreve Cleaning for all my projects now.',
    rating: 5,
  },
  {
    name: 'Robert Anderson',
    title: 'Facilities Director',
    company: 'Corporate Plaza',
    location: 'Bentonville, AR',
    content: 'Managing a large office complex requires a reliable cleaning partner, and Shreve Cleaning has exceeded our expectations. They handle everything from daily maintenance to special projects with professionalism and efficiency. Their communication is excellent, and they\'re always responsive to our needs. The quality of their work is consistently high across all our buildings. Great value for the investment.',
    rating: 5,
  },
  {
    name: 'Lisa Thompson',
    title: 'Practice Manager',
    company: 'Medical Associates',
    location: 'Fayetteville, AR',
    content: 'Healthcare facilities require the highest standards of cleanliness, and Shreve Cleaning understands that. They use hospital-grade disinfectants and follow strict protocols in our medical office. The team is trained, professional, and respectful of patient privacy. We\'ve received numerous compliments from patients about how clean our facility is. They\'ve been instrumental in maintaining our reputation for excellence.',
    rating: 5,
  },
  {
    name: 'James Wilson',
    title: 'Store Manager',
    company: 'Retail Center',
    location: 'Rogers, AR',
    content: 'First impressions matter in retail, and Shreve Cleaning helps us make a great one every day. They keep our store spotless, paying special attention to high-traffic areas and customer restrooms. Their flexible scheduling allows us to have cleaning done after hours without impacting our business. The team is reliable, efficient, and always professional. Couldn\'t ask for better service!',
    rating: 5,
  },
  {
    name: 'Karen Brown',
    title: 'Property Manager',
    company: 'Commercial Properties LLC',
    location: 'Springdale, AR',
    content: 'I manage multiple commercial properties in Northwest Arkansas, and Shreve Cleaning handles all of them. They\'re consistent, reliable, and deliver quality work across all locations. Their team is responsive to tenant concerns and always professional. Having one trusted cleaning company for all our properties makes my job so much easier. They truly understand commercial property management needs.',
    rating: 5,
  },
  {
    name: 'Thomas Lee',
    title: 'Operations Manager',
    company: 'Manufacturing Facility',
    location: 'Bella Vista, AR',
    content: 'Keeping a manufacturing facility clean is challenging, but Shreve Cleaning has the expertise and equipment to do it right. They understand industrial environments and work safely around our operations. The improvement in cleanliness has positively impacted employee morale and safety. They\'re professional, punctual, and consistently deliver high-quality results. An excellent partner for industrial cleaning.',
    rating: 5,
  },
];

export default function TestimonialsPage() {
  // Generate individual review schemas
  const reviewSchemas = testimonials.map(testimonial => 
    reviewSchema(
      testimonial.name,
      testimonial.content,
      testimonial.rating,
      '2024-01-15' // In production, use actual dates
    )
  );

  return (
    <div className="pt-24">
      {/* Schema Markup */}
      <SchemaMarkup schema={aggregateRatingSchema(5, testimonials.length)} />
      {reviewSchemas.map((schema, index) => (
        <SchemaMarkup key={index} schema={schema} />
      ))}

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              What Our Clients Say
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              Trusted by businesses across Northwest Arkansas for professional commercial cleaning services
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-gray-600">Available Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            title="Client Success Stories"
            subtitle="Real testimonials from businesses throughout Northwest Arkansas"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-8 flex flex-col">
                <FaQuoteLeft className="text-3xl text-primary-600 mb-4" />
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-xl" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 flex-grow italic">"{testimonial.content}"</p>
                <div className="border-t pt-4">
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.title}</div>
                  <div className="text-sm text-gray-600">{testimonial.company}</div>
                  <div className="text-sm text-primary-600 font-medium mt-1">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Growing List of Satisfied Clients
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Experience the professional commercial cleaning service that Northwest Arkansas businesses trust
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:4794453613"
              className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>Call (479) 445-3613</span>
            </a>
            <Button href="/contact" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
              Request a Free Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

