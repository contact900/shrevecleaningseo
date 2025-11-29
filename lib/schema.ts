// JSON-LD Schema Markup for SEO

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://shrevecleaning.com',
  name: 'Shreve Cleaning',
  image: 'https://shrevecleaning.com/logo.png',
  description: 'Professional commercial cleaning services in Northwest Arkansas. Office cleaning, warehouse cleaning, church cleaning, and construction cleanup in Fayetteville, Bentonville, Rogers, and Springdale.',
  url: 'https://shrevecleaning.com',
  telephone: '+14794453613',
  email: 'contact@shrevecleaning.com',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Northwest Arkansas',
    addressRegion: 'AR',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 36.0822,
    longitude: -94.1719,
  },
  areaServed: [
    {
      '@type': 'City',
      name: 'Fayetteville',
      '@id': 'https://en.wikipedia.org/wiki/Fayetteville,_Arkansas',
    },
    {
      '@type': 'City',
      name: 'Bentonville',
      '@id': 'https://en.wikipedia.org/wiki/Bentonville,_Arkansas',
    },
    {
      '@type': 'City',
      name: 'Rogers',
      '@id': 'https://en.wikipedia.org/wiki/Rogers,_Arkansas',
    },
    {
      '@type': 'City',
      name: 'Springdale',
      '@id': 'https://en.wikipedia.org/wiki/Springdale,_Arkansas',
    },
    {
      '@type': 'City',
      name: 'Bella Vista',
    },
    {
      '@type': 'City',
      name: 'Siloam Springs',
    },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
  sameAs: [
    'https://www.facebook.com/shrevecleaning',
    'https://www.linkedin.com/company/shrevecleaning',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '500',
  },
};

export const serviceSchema = (serviceName: string, description: string, url: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: serviceName,
  provider: {
    '@type': 'LocalBusiness',
    name: 'Shreve Cleaning',
    telephone: '+14794453613',
    url: 'https://shrevecleaning.com',
  },
  areaServed: {
    '@type': 'State',
    name: 'Arkansas',
  },
  description: description,
  url: url,
});

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Shreve Cleaning',
  url: 'https://shrevecleaning.com',
  logo: 'https://shrevecleaning.com/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+14794453613',
    contactType: 'customer service',
    areaServed: 'US',
    availableLanguage: 'English',
  },
  sameAs: [
    'https://www.facebook.com/shrevecleaning',
    'https://www.linkedin.com/company/shrevecleaning',
  ],
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const blogPostSchema = (
  title: string,
  description: string,
  url: string,
  datePublished: string,
  keywords: string[]
) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: title,
  description: description,
  url: url,
  datePublished: datePublished,
  dateModified: datePublished,
  author: {
    '@type': 'Organization',
    name: 'Shreve Cleaning',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Shreve Cleaning',
    logo: {
      '@type': 'ImageObject',
      url: 'https://shrevecleaning.com/logo.png',
    },
  },
  keywords: keywords.join(', '),
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': url,
  },
});

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const reviewSchema = (
  reviewerName: string,
  reviewText: string,
  rating: number,
  datePublished: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'Review',
  itemReviewed: {
    '@type': 'LocalBusiness',
    name: 'Shreve Cleaning',
    image: 'https://shrevecleaning.com/logo.png',
    telephone: '+14794453613',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Northwest Arkansas',
      addressRegion: 'AR',
      addressCountry: 'US',
    },
  },
  reviewRating: {
    '@type': 'Rating',
    ratingValue: rating.toString(),
    bestRating: '5',
    worstRating: '1',
  },
  author: {
    '@type': 'Person',
    name: reviewerName,
  },
  reviewBody: reviewText,
  datePublished: datePublished,
});

export const aggregateRatingSchema = (ratingValue: number, reviewCount: number) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Shreve Cleaning',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: ratingValue.toString(),
    reviewCount: reviewCount.toString(),
    bestRating: '5',
    worstRating: '1',
  },
});

export const howToSchema = (
  name: string,
  description: string,
  steps: { name: string; text: string }[],
  totalTime?: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: name,
  description: description,
  totalTime: totalTime || 'PT30M',
  step: steps.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step.name,
    text: step.text,
  })),
  estimatedCost: {
    '@type': 'MonetaryAmount',
    currency: 'USD',
    value: '0',
  },
});

export const articleSchema = (
  headline: string,
  description: string,
  url: string,
  datePublished: string,
  dateModified: string,
  keywords: string[]
) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: headline,
  description: description,
  url: url,
  datePublished: datePublished,
  dateModified: dateModified,
  author: {
    '@type': 'Organization',
    name: 'Shreve Cleaning',
    url: 'https://shrevecleaning.com',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Shreve Cleaning',
    logo: {
      '@type': 'ImageObject',
      url: 'https://shrevecleaning.com/logo.png',
    },
  },
  keywords: keywords.join(', '),
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': url,
  },
  articleBody: description,
});

export const imageSchema = (
  url: string,
  caption: string,
  width?: number,
  height?: number
) => ({
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  url: url,
  caption: caption,
  width: width?.toString(),
  height: height?.toString(),
  contentUrl: url,
});

export const videoSchema = (
  name: string,
  description: string,
  thumbnailUrl: string,
  uploadDate: string,
  contentUrl: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: name,
  description: description,
  thumbnailUrl: thumbnailUrl,
  uploadDate: uploadDate,
  contentUrl: contentUrl,
  embedUrl: contentUrl,
});

export const productSchema = (
  name: string,
  description: string,
  imageUrl: string,
  price: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: name,
  description: description,
  image: imageUrl,
  brand: {
    '@type': 'Brand',
    name: 'Shreve Cleaning',
  },
  offers: {
    '@type': 'Offer',
    price: price,
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    seller: {
      '@type': 'Organization',
      name: 'Shreve Cleaning',
    },
  },
});

