'use client';

import React, { useState } from 'react';
import { Calculator, DollarSign, CheckCircle } from 'lucide-react';

interface CalculatorResults {
  monthlyCost: number;
  weeklyCost: number;
  annualCost: number;
}

const facilityTypes = [
  { value: 'office', label: 'Office Space', baseRate: 0.10 },
  { value: 'warehouse', label: 'Warehouse/Distribution', baseRate: 0.08 },
  { value: 'retail', label: 'Retail Store', baseRate: 0.12 },
  { value: 'medical', label: 'Medical Office', baseRate: 0.15 },
  { value: 'restaurant', label: 'Restaurant', baseRate: 0.18 },
  { value: 'gym', label: 'Gym/Fitness Center', baseRate: 0.14 },
  { value: 'school', label: 'School/Education', baseRate: 0.09 },
  { value: 'church', label: 'Church', baseRate: 0.08 },
];

const frequencies = [
  { value: 'daily', label: 'Daily (5x/week)', multiplier: 1.0 },
  { value: 'weekly', label: 'Weekly', multiplier: 0.25 },
  { value: 'biweekly', label: 'Bi-Weekly', multiplier: 0.15 },
  { value: 'monthly', label: 'Monthly', multiplier: 0.08 },
];

export default function CostCalculator() {
  const [squareFeet, setSquareFeet] = useState<string>('');
  const [facilityType, setFacilityType] = useState<string>('office');
  const [frequency, setFrequency] = useState<string>('weekly');
  const [restrooms, setRestrooms] = useState<string>('2');
  const [results, setResults] = useState<CalculatorResults | null>(null);

  const calculateCost = () => {
    const sqft = parseFloat(squareFeet) || 0;
    const restroomCount = parseInt(restrooms) || 0;

    const selectedFacility = facilityTypes.find(f => f.value === facilityType);
    const selectedFrequency = frequencies.find(f => f.value === frequency);

    if (!selectedFacility || !selectedFrequency || sqft === 0) {
      return;
    }

    // Base calculation: square footage × facility rate × frequency multiplier
    let baseMonthly = sqft * selectedFacility.baseRate * selectedFrequency.multiplier * 4; // 4 weeks
    
    // Add restroom premium ($25/restroom)
    baseMonthly += restroomCount * 25;

    // Calculate other frequencies
    const monthly = baseMonthly;
    const weekly = monthly / 4;
    const annual = monthly * 12;

    setResults({
      monthlyCost: Math.round(monthly),
      weeklyCost: Math.round(weekly),
      annualCost: Math.round(annual),
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center mb-6">
        <Calculator className="w-8 h-8 text-primary-600 mr-3" />
        <h2 className="text-3xl font-bold text-neutral-900">Commercial Cleaning Cost Calculator</h2>
      </div>
      
      <p className="text-neutral-600 mb-8">
        Get an instant estimate of cleaning costs for your Northwest Arkansas facility. 
        This calculator provides a rough estimate based on typical pricing for commercial cleaning services.
      </p>

      <div className="space-y-6 mb-8">
        {/* Facility Type */}
        <div>
          <label className="block text-sm font-semibold text-neutral-900 mb-2">
            Facility Type
          </label>
          <select
            value={facilityType}
            onChange={(e) => setFacilityType(e.target.value)}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
          >
            {facilityTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Square Footage */}
        <div>
          <label className="block text-sm font-semibold text-neutral-900 mb-2">
            Square Footage
          </label>
          <input
            type="number"
            value={squareFeet}
            onChange={(e) => setSquareFeet(e.target.value)}
            placeholder="Enter total square footage"
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
            min="0"
          />
        </div>

        {/* Cleaning Frequency */}
        <div>
          <label className="block text-sm font-semibold text-neutral-900 mb-2">
            Cleaning Frequency
          </label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
          >
            {frequencies.map((freq) => (
              <option key={freq.value} value={freq.value}>
                {freq.label}
              </option>
            ))}
          </select>
        </div>

        {/* Number of Restrooms */}
        <div>
          <label className="block text-sm font-semibold text-neutral-900 mb-2">
            Number of Restrooms
          </label>
          <input
            type="number"
            value={restrooms}
            onChange={(e) => setRestrooms(e.target.value)}
            placeholder="Number of restrooms"
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
            min="0"
          />
        </div>

        {/* Calculate Button */}
        <button
          onClick={calculateCost}
          className="w-full bg-primary-600 text-white font-semibold py-4 px-6 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center"
        >
          <Calculator className="w-5 h-5 mr-2" />
          Calculate Estimated Cost
        </button>
      </div>

      {/* Results */}
      {results && (
        <div className="bg-primary-50 rounded-lg p-6 border-2 border-primary-200">
          <div className="flex items-center mb-4">
            <DollarSign className="w-6 h-6 text-primary-600 mr-2" />
            <h3 className="text-2xl font-bold text-neutral-900">Estimated Costs</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-sm text-neutral-600 mb-1">Weekly</p>
              <p className="text-3xl font-bold text-primary-600">${results.weeklyCost}</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border-2 border-primary-600">
              <p className="text-sm text-neutral-600 mb-1">Monthly</p>
              <p className="text-3xl font-bold text-primary-600">${results.monthlyCost}</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-sm text-neutral-600 mb-1">Annual</p>
              <p className="text-3xl font-bold text-primary-600">${results.annualCost.toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-neutral-700 mb-3">
              <strong>Important Note:</strong> This is a rough estimate for budgeting purposes. 
              Actual costs may vary based on:
            </p>
            <ul className="text-sm text-neutral-600 space-y-1">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Specific cleaning requirements and scope of work</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Condition of facility and current cleanliness level</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Special services needed (window cleaning, floor care, etc.)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Schedule and timing preferences</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 text-center">
        <p className="text-neutral-700 mb-4">
          Ready for an accurate, customized quote for your specific needs?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:479-445-3613"
            className="inline-flex items-center justify-center px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-colors"
          >
            Call (479) 445-3613
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-colors"
          >
            Request Free Quote
          </a>
        </div>
      </div>
    </div>
  );
}

