import React from 'react';
import Link from 'next/link';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaLinkedin } from 'react-icons/fa';

const services = [
  { name: 'Office Cleaning', href: '/services/office-cleaning' },
  { name: 'Warehouse Cleaning', href: '/services/warehouse-cleaning' },
  { name: 'Church Cleaning', href: '/services/church-cleaning' },
  { name: 'Construction Cleanup', href: '/services/construction-cleanup' },
];

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];

const serviceAreas = [
  'Fayetteville',
  'Bentonville',
  'Rogers',
  'Springdale',
  'Bella Vista',
  'Siloam Springs',
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">Shreve Cleaning</h3>
            <p className="text-gray-400 mb-6">
              Professional commercial cleaning services in Northwest Arkansas. Your trusted partner for spotless facilities.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook className="text-2xl" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FaPhone className="text-primary-500 mt-1" />
                <a
                  href="tel:4794453613"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  (479) 445-3613
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <FaEnvelope className="text-primary-500 mt-1" />
                <a
                  href="mailto:contact@shrevecleaning.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  contact@shrevecleaning.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-primary-500 mt-1" />
                <span className="text-gray-400">
                  Northwest Arkansas
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>
            &copy; {currentYear} Shreve Cleaning. All rights reserved. Professional commercial cleaning services in Northwest Arkansas.
          </p>
        </div>
      </div>
    </footer>
  );
}

