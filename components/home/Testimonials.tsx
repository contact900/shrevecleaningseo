import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'Tech Solutions Inc., Bentonville',
    content: 'Shreve Cleaning has been maintaining our office for over 3 years. Their attention to detail and reliability is unmatched. Our workspace always looks professional and welcoming.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    company: 'Distribution Center, Rogers',
    content: 'As a warehouse manager, cleanliness is crucial for safety and efficiency. Shreve Cleaning delivers exceptional service every time. Highly recommended for commercial facilities.',
    rating: 5,
  },
  {
    name: 'Pastor David Williams',
    company: 'Community Church, Fayetteville',
    content: 'Our church has never looked better! The team is respectful, thorough, and understands the unique needs of our facility. We appreciate their flexibility and professionalism.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Trusted by businesses across Northwest Arkansas"
          className="mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="card p-8">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-xl" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
              <div>
                <div className="font-bold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

