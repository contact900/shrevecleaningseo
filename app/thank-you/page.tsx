import type { Metadata } from 'next';
import { CheckCircle, Phone, Mail, Calendar } from 'lucide-react';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Thank You | Shreve Cleaning',
  description: 'Thank you for contacting Shreve Cleaning. We\'ll be in touch soon!',
  robots: 'noindex, nofollow',
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">
            Thank You for Reaching Out!
          </h1>
          <p className="text-xl text-neutral-600">
            Your message has been received successfully.
          </p>
        </div>

        {/* Next Steps Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">What Happens Next?</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">We'll Review Your Request</h3>
                <p className="text-neutral-600">
                  Our team will carefully review your message and any details you've provided about your facility and cleaning needs.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">We'll Contact You Within 24 Hours</h3>
                <p className="text-neutral-600">
                  Expect a call or email from our team within one business day. We'll answer your questions and discuss your specific requirements.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">Free On-Site Assessment</h3>
                <p className="text-neutral-600">
                  If requested, we'll schedule a convenient time to visit your facility, assess your needs, and provide a detailed quote.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-lg text-neutral-900 mb-1">Customized Quote Delivered</h3>
                <p className="text-neutral-600">
                  You'll receive a comprehensive, transparent quote with no hidden fees—just clear pricing for professional cleaning services.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Options */}
        <div className="bg-primary-50 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-bold text-neutral-900 mb-4">Need Immediate Assistance?</h3>
          <p className="text-neutral-700 mb-6">
            If you have urgent cleaning needs or prefer to speak with us right away, don't wait for our response—call us now!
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

        {/* While You Wait Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-xl font-bold text-neutral-900 mb-4">While You're Waiting...</h3>
          <p className="text-neutral-700 mb-6">
            Learn more about our services and how we help Northwest Arkansas businesses maintain spotless facilities:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <Link 
              href="/services" 
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <Calendar className="w-6 h-6 text-primary-600 mr-3" />
              <span className="font-semibold text-neutral-900">Explore Our Services</span>
            </Link>
            <Link 
              href="/case-studies" 
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <CheckCircle className="w-6 h-6 text-primary-600 mr-3" />
              <span className="font-semibold text-neutral-900">View Case Studies</span>
            </Link>
            <Link 
              href="/blog" 
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <Mail className="w-6 h-6 text-primary-600 mr-3" />
              <span className="font-semibold text-neutral-900">Read Our Blog</span>
            </Link>
            <Link 
              href="/testimonials" 
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <CheckCircle className="w-6 h-6 text-primary-600 mr-3" />
              <span className="font-semibold text-neutral-900">Read Testimonials</span>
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

