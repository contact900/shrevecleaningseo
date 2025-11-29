import type { Metadata } from 'next';
import { CheckCircle, Phone, Mail, FileText } from 'lucide-react';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Quote Request Received | Shreve Cleaning',
  description: 'Thank you for requesting a quote from Shreve Cleaning. We\'ll prepare your customized estimate shortly!',
  robots: 'noindex, nofollow',
};

export default function QuoteSubmittedPage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">
            Quote Request Received!
          </h1>
          <p className="text-xl text-neutral-600">
            We're preparing your customized cleaning estimate.
          </p>
        </div>

        {/* Confirmation Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start mb-6">
            <FileText className="w-8 h-8 text-primary-600 mr-4 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Your Quote is Being Prepared</h2>
              <p className="text-neutral-600">
                We've received all the details about your facility and cleaning needs. Our team is now working 
                on creating a comprehensive, customized quote just for you.
              </p>
            </div>
          </div>

          <div className="bg-primary-50 rounded-lg p-6">
            <h3 className="font-semibold text-lg text-neutral-900 mb-3">What's Included in Your Quote:</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">Detailed breakdown of services based on your facility's needs</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">Transparent pricing with no hidden fees</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">Recommended cleaning schedule and frequency</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">Flexible service options to fit your budget</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">Option for free on-site assessment if needed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Timeline Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Your Quote Timeline</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">Review & Analysis (1-2 hours)</h3>
                <p className="text-neutral-600">
                  Our team reviews your facility details and cleaning requirements to ensure accuracy.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">Quote Preparation (Same Day)</h3>
                <p className="text-neutral-600">
                  We create a detailed, customized quote based on your specific needs and industry requirements.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">Quote Delivery (Within 24 Hours)</h3>
                <p className="text-neutral-600">
                  You'll receive your comprehensive quote via email, typically within one business day.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">Follow-Up Call</h3>
                <p className="text-neutral-600">
                  We'll call to discuss your quote, answer questions, and schedule an on-site visit if desired.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Options */}
        <div className="bg-accent-50 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-bold text-neutral-900 mb-4">Can't Wait? Let's Talk Now!</h3>
          <p className="text-neutral-700 mb-6">
            If you have questions or need to discuss your cleaning needs immediately, we're here and ready to help. 
            Our team is standing by to provide personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              href="tel:479-445-3613" 
              variant="primary" 
              size="lg"
              className="inline-flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call (479) 445-3613
            </Button>
            <Button 
              href="mailto:contact@shrevecleaning.com" 
              variant="outline" 
              size="lg"
              className="inline-flex items-center justify-center"
            >
              <Mail className="mr-2 h-5 w-5" />
              Email Us
            </Button>
          </div>
        </div>

        {/* Why Choose Shreve */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h3 className="text-xl font-bold text-neutral-900 mb-4">Why Northwest Arkansas Businesses Choose Shreve Cleaning</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-neutral-900">Local Expertise</p>
                <p className="text-sm text-neutral-600">Serving Bentonville, Fayetteville, Rogers, Springdale, and all of NWA</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-neutral-900">Trusted & Reliable</p>
                <p className="text-sm text-neutral-600">Background-checked staff and 99.8% on-time performance</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-neutral-900">Industry-Specific</p>
                <p className="text-sm text-neutral-600">Specialized cleaning for healthcare, education, retail, and more</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-neutral-900">Transparent Pricing</p>
                <p className="text-sm text-neutral-600">No hidden fees, just honest, fair quotes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Learn More */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-xl font-bold text-neutral-900 mb-4">Learn More About Our Services</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Link 
              href="/services" 
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <FileText className="w-6 h-6 text-primary-600 mr-3" />
              <span className="font-semibold text-neutral-900">View All Services</span>
            </Link>
            <Link 
              href="/case-studies" 
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <CheckCircle className="w-6 h-6 text-primary-600 mr-3" />
              <span className="font-semibold text-neutral-900">Read Success Stories</span>
            </Link>
          </div>
        </div>

        {/* Return Home */}
        <div className="text-center mt-8">
          <Link href="/" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
            ← Return to Home Page
          </Link>
        </div>
      </div>
    </div>
  );
}

