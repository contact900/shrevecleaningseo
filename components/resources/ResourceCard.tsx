'use client';

import React from 'react';
import { Download, CheckSquare, FileText, Book, Lightbulb } from 'lucide-react';

interface ResourceCardProps {
  icon: string;
  title: string;
  description: string;
  category: string;
  benefit: string;
  categoryColors: Record<string, string>;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  CheckSquare,
  FileText,
  Book,
  Lightbulb,
};

export default function ResourceCard({
  icon: iconName,
  title,
  description,
  category,
  benefit,
  categoryColors,
}: ResourceCardProps) {
  const IconComponent = iconMap[iconName] || FileText;
  
  return (
    <div className="bg-neutral-50 rounded-lg p-6 hover:shadow-lg transition-shadow border border-neutral-200">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <IconComponent className="w-6 h-6" />
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[category] || 'bg-neutral-100 text-neutral-800'}`}>
          {category}
        </span>
      </div>
      <h3 className="text-xl font-bold text-neutral-900 mb-2">
        {title}
      </h3>
      <p className="text-neutral-600 mb-4">
        {description}
      </p>
      <div className="bg-white p-3 rounded border border-primary-200 mb-4">
        <p className="text-sm text-primary-700">
          <strong>Benefit:</strong> {benefit}
        </p>
      </div>
      <button
        className="w-full inline-flex items-center justify-center px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
        onClick={() => alert('This is a demo. In production, this would download the resource or open a contact form to request it.')}
      >
        <Download className="w-4 h-4 mr-2" />
        Request Resource
      </button>
    </div>
  );
}

