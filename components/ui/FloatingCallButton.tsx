'use client';

import React from 'react';
import { FaPhone } from 'react-icons/fa';

export default function FloatingCallButton() {
  const phoneNumber = '4794453613';
  const displayNumber = '(479) 445-3613';

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full shadow-2xl hover:bg-green-700 hover:scale-110 transition-all duration-300 animate-bounce lg:w-auto lg:px-6 lg:rounded-full group"
      aria-label="Call Shreve Cleaning"
    >
      <FaPhone className="text-2xl lg:mr-2" />
      <span className="hidden lg:inline-block font-semibold">{displayNumber}</span>
    </a>
  );
}

