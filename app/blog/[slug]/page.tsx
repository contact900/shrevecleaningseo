import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaCalendar, FaArrowLeft, FaPhone } from 'react-icons/fa';
import { blogPosts } from '@/lib/blogPosts';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Shreve Cleaning Blog`,
    description: post.excerpt,
    keywords: post.keywords,
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-24">
      {/* Back to Blog */}
      <section className="bg-gray-50 py-6">
        <div className="container-custom">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            <FaArrowLeft className="mr-2" />
            Back to Blog
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                {post.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {post.title}
            </h1>
            <div className="flex items-center space-x-4 text-primary-100">
              <div className="flex items-center space-x-2">
                <FaCalendar />
                <span>{post.date}</span>
              </div>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {post.content}
            </div>

            {/* CTA Box */}
            <div className="mt-12 bg-primary-50 border-2 border-primary-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need Professional Commercial Cleaning?
              </h3>
              <p className="text-gray-700 mb-6">
                Shreve Cleaning provides expert commercial cleaning services throughout Northwest Arkansas. 
                Contact us today for a free consultation and quote.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:4794453613"
                  className="btn-call inline-flex items-center justify-center space-x-2"
                >
                  <FaPhone />
                  <span>Call (479) 445-3613</span>
                </a>
                <Link
                  href="/contact"
                  className="btn-secondary inline-flex items-center justify-center"
                >
                  Request a Free Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {post.relatedPosts && post.relatedPosts.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {post.relatedPosts.map((relatedSlug) => {
                  const relatedPost = blogPosts.find((p) => p.slug === relatedSlug);
                  if (!relatedPost) return null;
                  
                  return (
                    <Link
                      key={relatedPost.slug}
                      href={`/blog/${relatedPost.slug}`}
                      className="card p-6 hover:shadow-xl transition-shadow duration-300"
                    >
                      <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-3">
                        {relatedPost.category}
                      </span>
                      <h3 className="text-xl font-bold mb-2 text-gray-900 hover:text-primary-600">
                        {relatedPost.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{relatedPost.excerpt}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

