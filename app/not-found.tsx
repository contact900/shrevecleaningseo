import Link from 'next/link';
import { Home, Search, Phone, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';

export const metadata = {
  title: '404 - Page Not Found | Shreve Cleaning',
  description: 'Sorry, the page you\'re looking for doesn\'t exist.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 flex items-center justify-center py-20 px-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Graphic */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </div>

        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
          Oops! Page Not Found
        </h2>
        <p className="text-lg text-neutral-600 mb-8">
          The page you're looking for seems to have been moved, deleted, or doesn't exist. 
          Don't worry—we'll help you find what you need!
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Home className="w-5 h-5 mr-2" />
            Go to Homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-colors"
          >
            <Phone className="w-5 h-5 mr-2" />
            Contact Us
          </Link>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-xl font-bold text-neutral-900 mb-6">
            Looking for something? Try these popular pages:
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/services"
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-primary-50 hover:border-primary-300 border-2 border-transparent transition-all text-left"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-3">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900">Services</p>
                <p className="text-sm text-neutral-600">Explore our cleaning services</p>
              </div>
            </Link>

            <Link
              href="/industries"
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-primary-50 hover:border-primary-300 border-2 border-transparent transition-all text-left"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-3">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900">Industries</p>
                <p className="text-sm text-neutral-600">Industry-specific cleaning</p>
              </div>
            </Link>

            <Link
              href="/locations"
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-primary-50 hover:border-primary-300 border-2 border-transparent transition-all text-left"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-3">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900">Locations</p>
                <p className="text-sm text-neutral-600">Areas we serve in NWA</p>
              </div>
            </Link>

            <Link
              href="/case-studies"
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-primary-50 hover:border-primary-300 border-2 border-transparent transition-all text-left"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-3">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900">Case Studies</p>
                <p className="text-sm text-neutral-600">Real results from NWA businesses</p>
              </div>
            </Link>

            <Link
              href="/blog"
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-primary-50 hover:border-primary-300 border-2 border-transparent transition-all text-left"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-3">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900">Blog</p>
                <p className="text-sm text-neutral-600">Cleaning tips and insights</p>
              </div>
            </Link>

            <Link
              href="/contact"
              className="flex items-center p-4 bg-neutral-50 rounded-lg hover:bg-primary-50 hover:border-primary-300 border-2 border-transparent transition-all text-left"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-3">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900">Contact</p>
                <p className="text-sm text-neutral-600">Get in touch with us</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 p-6 bg-primary-600 text-white rounded-lg">
          <h3 className="text-xl font-bold mb-2">Need Cleaning Services in Northwest Arkansas?</h3>
          <p className="mb-4">Call us now for a free quote!</p>
          <Button 
            href="tel:479-445-3613" 
            variant="secondary" 
            size="lg"
            className="inline-flex items-center justify-center"
          >
            <Phone className="mr-2 h-5 w-5" />
            (479) 445-3613
          </Button>
        </div>
      </div>
    </div>
  );
}

