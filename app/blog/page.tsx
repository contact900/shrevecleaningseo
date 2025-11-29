import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import { FaCalendar, FaArrowRight } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Commercial Cleaning Blog - Tips & Insights for Northwest Arkansas',
  description: 'Expert commercial cleaning tips, advice, and insights for businesses in Northwest Arkansas. Learn about office cleaning, warehouse maintenance, and more from Shreve Cleaning.',
  keywords: ['commercial cleaning blog', 'cleaning tips NWA', 'office cleaning advice', 'Northwest Arkansas cleaning', 'janitorial tips'],
};

const blogPosts = [
  {
    slug: 'office-cleaning-signs-bentonville',
    title: '5 Signs Your Bentonville Office Needs Professional Cleaning',
    excerpt: 'Discover the key indicators that it\'s time to hire professional commercial cleaning services for your Bentonville office space.',
    date: 'November 20, 2024',
    category: 'Office Cleaning',
    readTime: '5 min read',
  },
  {
    slug: 'warehouse-deep-cleaning-frequency',
    title: 'How Often Should Warehouses in Rogers Be Deep Cleaned?',
    excerpt: 'Learn the optimal cleaning schedule for warehouses and distribution centers in Rogers and Northwest Arkansas to maintain safety and efficiency.',
    date: 'November 15, 2024',
    category: 'Warehouse Cleaning',
    readTime: '6 min read',
  },
  {
    slug: 'church-cleaning-checklist-springdale',
    title: 'Complete Church Cleaning Checklist for Springdale Facilities',
    excerpt: 'A comprehensive guide to maintaining a clean, welcoming church environment for your Springdale congregation.',
    date: 'November 10, 2024',
    category: 'Church Cleaning',
    readTime: '7 min read',
  },
  {
    slug: 'post-construction-cleanup-guide-nwa',
    title: 'Post-Construction Cleanup: What to Expect in Northwest Arkansas',
    excerpt: 'Everything you need to know about post-construction cleaning services for your new or renovated facility in NWA.',
    date: 'November 5, 2024',
    category: 'Construction Cleanup',
    readTime: '8 min read',
  },
  {
    slug: 'green-cleaning-solutions-fayetteville',
    title: 'Eco-Friendly Cleaning Solutions for Fayetteville Businesses',
    excerpt: 'Discover the benefits of green cleaning products and sustainable practices for your Fayetteville commercial facility.',
    date: 'November 1, 2024',
    category: 'Green Cleaning',
    readTime: '5 min read',
  },
];

export default function BlogPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Commercial Cleaning Blog
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              Expert tips, insights, and advice for businesses in Northwest Arkansas
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            title="Latest Articles"
            subtitle="Stay informed with expert cleaning tips and industry insights"
            className="mb-16"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <article className="card p-6 h-full flex flex-col hover:border-primary-500 border-2 border-transparent transition-all duration-300">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 flex-grow">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2">
                      <FaCalendar />
                      <span>{post.date}</span>
                    </div>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <div className="flex items-center text-primary-600 font-semibold group-hover:underline">
                    <span>Read More</span>
                    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Professional Cleaning Services?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Contact Shreve Cleaning for expert commercial cleaning in Northwest Arkansas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:4794453613"
              className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>Call (479) 445-3613</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary bg-white text-primary-600 hover:bg-gray-100 inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>Request a Quote</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

