import React from 'react';
import Button from '@/components/ui/Button';
import { FaPhone, FaEnvelope } from 'react-icons/fa';

export default function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Experience Professional Commercial Cleaning?
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Get a free quote today and discover why businesses across Northwest Arkansas trust Shreve Cleaning
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:4794453613"
              className="btn-call flex items-center space-x-2 text-lg px-8 py-4"
            >
              <FaPhone />
              <span>Call (479) 445-3613</span>
            </a>
            <Button
              href="/contact"
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-gray-100 flex items-center space-x-2 text-lg px-8 py-4"
            >
              <FaEnvelope />
              <span>Request a Quote</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

