import React from 'react';
import Link from 'next/link';
import { IconType } from 'react-icons';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: IconType;
  href: string;
}

export default function ServiceCard({ title, description, icon: Icon, href }: ServiceCardProps) {
  return (
    <Link href={href} className="group">
      <div className="card p-8 h-full hover:border-primary-500 border-2 border-transparent transition-all duration-300">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
            <Icon className="text-4xl text-primary-600 group-hover:text-white transition-colors duration-300" />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-gray-600 mb-6">
            {description}
          </p>
          <span className="text-primary-600 font-semibold group-hover:underline">
            Learn More →
          </span>
        </div>
      </div>
    </Link>
  );
}

