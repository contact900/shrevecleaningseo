import type { Metadata } from 'next';
import { Phone, Calculator } from 'lucide-react';
import Button from '@/components/ui/Button';
import CostCalculator from '@/components/tools/CostCalculator';

export const metadata: Metadata = {
  title: 'Commercial Cleaning Cost Calculator | Free Estimate Tool | Shreve Cleaning NWA',
  description: 'Use our free commercial cleaning cost calculator to estimate cleaning costs for your Northwest Arkansas facility. Get instant pricing estimates for Fayetteville, Bentonville, Rogers businesses.',
  keywords: 'commercial cleaning cost calculator, cleaning cost estimator, janitorial pricing NWA, cleaning quote calculator Arkansas',
};

export default function CostCalculatorPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center mb-4">
              <Calculator className="w-12 h-12 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold">
                Cost Calculator
              </h1>
            </div>
            <p className="text-xl mb-8 text-primary-100">
              Get an instant estimate for commercial cleaning services in Northwest Arkansas. 
              Our calculator provides rough pricing based on facility type, size, and cleaning frequency.
            </p>
            <p className="text-sm text-primary-200">
              For accurate, customized quotes, contact us for a free on-site assessment.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CostCalculator />
        </div>
      </section>

      {/* How Pricing Works */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">How Commercial Cleaning Pricing Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Factors That Affect Cost</h3>
              <ul className="space-y-2 text-neutral-700">
                <li>• Facility size (square footage)</li>
                <li>• Type of facility and cleaning needs</li>
                <li>• Cleaning frequency (daily, weekly, etc.)</li>
                <li>• Number and condition of restrooms</li>
                <li>• Special services required</li>
                <li>• Current facility condition</li>
                <li>• Time of day for cleaning</li>
                <li>• Location within Northwest Arkansas</li>
              </ul>
            </div>
            <div className="bg-neutral-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Services Often Included</h3>
              <ul className="space-y-2 text-neutral-700">
                <li>• Trash removal and recycling</li>
                <li>• Restroom cleaning and restocking</li>
                <li>• Floor care (vacuum, mop)</li>
                <li>• Dusting and surface cleaning</li>
                <li>• Kitchen/break room cleaning</li>
                <li>• High-touch surface disinfection</li>
                <li>• Entry and common area maintenance</li>
                <li>• Window and glass cleaning (interior)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need an Accurate Quote?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            While our calculator provides helpful estimates, nothing beats a customized quote based on your 
            exact needs. Contact us for a free, no-obligation assessment of your Northwest Arkansas facility.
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
              Request Free Assessment
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

