import React from 'react';
import Button from '@/components/ui/Button';
import { FaPhone, FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Northwest Arkansas' Premier Commercial Cleaning Service
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Professional cleaning solutions for offices, warehouses, churches, and commercial facilities across Fayetteville, Bentonville, Rogers, and Springdale
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:4794453613"
              className="btn-call flex items-center space-x-2 text-lg px-8 py-4"
            >
              <FaPhone />
              <span>Call (479) 445-3613</span>
            </a>
            <Button href="/contact" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100 flex items-center space-x-2 text-lg px-8 py-4">
              <span>Get Free Quote</span>
              <FaArrowRight />
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-primary-100">Years Experience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-primary-100">Happy Clients</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-primary-100">Available Service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

