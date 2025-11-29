// Template data for city location pages

export interface CityData {
  slug: string;
  name: string;
  zip: string;
  lat: number;
  lng: number;
  wikiUrl: string;
  metaDescription: string;
  heroSubtitle: string;
  mainDescription: string;
  secondaryDescription: string;
  areas: string[];
  services: { title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
  uniqueSellingPoints: { title: string; content: string }[];
}

export const cityData: Record<string, CityData> = {
  springdale: {
    slug: 'springdale',
    name: 'Springdale',
    zip: '72762',
    lat: 36.1867,
    lng: -94.1288,
    wikiUrl: 'https://en.wikipedia.org/wiki/Springdale,_Arkansas',
    metaDescription: 'Professional commercial cleaning services in Springdale, AR. Church cleaning, office cleaning, industrial facilities, and more. Trusted by Springdale businesses. Call (479) 445-3613.',
    heroSubtitle: 'Commercial & Church Cleaning Services in Springdale, Arkansas',
    mainDescription: 'Springdale, Arkansas\' diverse business community—from poultry processing facilities to churches and retail establishments—requires specialized commercial cleaning expertise. Shreve Cleaning provides comprehensive cleaning solutions tailored to Springdale\'s unique industrial and commercial landscape.',
    secondaryDescription: 'Whether you operate a church in one of Springdale\'s many neighborhoods, an office in the business district, or an industrial facility, our experienced team understands Springdale\'s cleaning needs and delivers reliable, professional service.',
    areas: [
      'Downtown Springdale',
      'Industrial District',
      'Church District',
      'Business Parks',
      'Retail Centers',
      'Commercial Corridors',
      'Har-Ber Meadows',
      'Northwest Springdale',
      'South Springdale',
      'Medical Facilities',
      'Food Processing Plants',
      'Distribution Centers',
    ],
    services: [
      { title: 'Church Cleaning', desc: 'Respectful cleaning for Springdale\'s many churches' },
      { title: 'Industrial Cleaning', desc: 'Specialized cleaning for food processing and manufacturing' },
      { title: 'Office Cleaning', desc: 'Professional office and administrative building cleaning' },
      { title: 'Retail Cleaning', desc: 'Customer-ready retail space maintenance' },
      { title: 'Medical Facilities', desc: 'Health department compliant medical facility cleaning' },
      { title: 'Food Service Cleaning', desc: 'Restaurant and food service facility cleaning' },
      { title: 'Warehouse Cleaning', desc: 'Distribution and storage facility maintenance' },
      { title: 'Commercial Kitchens', desc: 'Health code compliant kitchen cleaning' },
    ],
    faqs: [
      {
        question: 'Do you provide church cleaning services in Springdale?',
        answer: 'Yes! Springdale has a thriving faith community, and we specialize in respectful, thorough church cleaning. We understand the importance of maintaining a welcoming, clean environment for your congregation.',
      },
      {
        question: 'Can you handle industrial facility cleaning in Springdale?',
        answer: 'Absolutely. Springdale is home to major food processing and manufacturing facilities, and we have extensive experience with industrial cleaning that meets strict health and safety standards.',
      },
      {
        question: 'What areas of Springdale do you serve?',
        answer: 'We serve all areas of Springdale including downtown, the industrial district, all residential neighborhoods, business parks, and surrounding areas.',
      },
      {
        question: 'Do you clean medical offices in Springdale?',
        answer: 'Yes, we provide specialized medical facility cleaning that meets healthcare industry standards and regulations, ensuring a safe, sanitized environment for patients and staff.',
      },
    ],
    uniqueSellingPoints: [
      {
        title: 'Community Focus',
        content: 'Springdale\'s diverse, tight-knit community deserves cleaning services that respect local values. We\'re committed to serving Springdale businesses, churches, and organizations with the care and attention they deserve.',
      },
      {
        title: 'Industry Expertise',
        content: 'From food processing plants to churches to retail spaces, we understand Springdale\'s unique mix of industries. Our team is trained in the specific cleaning requirements of each sector.',
      },
      {
        title: 'Flexible & Reliable',
        content: 'We offer 24/7 cleaning services to accommodate Springdale\'s diverse business schedules, from early morning church services to third-shift manufacturing operations.',
      },
    ],
  },
  'bella-vista': {
    slug: 'bella-vista',
    name: 'Bella Vista',
    zip: '72714',
    lat: 36.4806,
    lng: -94.2677,
    wikiUrl: 'https://en.wikipedia.org/wiki/Bella_Vista,_Arkansas',
    metaDescription: 'Commercial cleaning services in Bella Vista, AR. Office cleaning, retail cleaning, and facility maintenance for Bella Vista businesses. Call (479) 445-3613 for a free quote.',
    heroSubtitle: 'Professional Commercial Cleaning in Bella Vista, Arkansas',
    mainDescription: 'Bella Vista, Arkansas\' growing business community benefits from professional commercial cleaning services that maintain the high standards this beautiful city is known for. Shreve Cleaning provides comprehensive cleaning solutions for Bella Vista offices, retail spaces, and commercial facilities.',
    secondaryDescription: 'Whether your business is located along major corridors like Highway 71 or in one of Bella Vista\'s business parks, our team delivers the quality cleaning service that keeps your facility looking its best.',
    areas: [
      'Highway 71 Corridor',
      'Business Parks',
      'Retail Centers',
      'Office Complexes',
      'Medical Centers',
      'Commercial Districts',
      'Community Facilities',
      'Shopping Centers',
      'Professional Buildings',
      'Service Businesses',
      'Lake Bella Vista Area',
      'North Bella Vista',
    ],
    services: [
      { title: 'Office Cleaning', desc: 'Professional office and administrative space cleaning' },
      { title: 'Retail Cleaning', desc: 'Customer-focused retail facility maintenance' },
      { title: 'Medical Office Cleaning', desc: 'Healthcare-compliant facility cleaning' },
      { title: 'Professional Buildings', desc: 'Multi-tenant building cleaning services' },
      { title: 'Community Centers', desc: 'Recreation and community facility cleaning' },
      { title: 'Service Business Cleaning', desc: 'Cleaning for salons, spas, and service providers' },
      { title: 'Restaurant Cleaning', desc: 'Food service establishment cleaning' },
      { title: 'Fitness Centers', desc: 'Gym and fitness facility sanitization' },
    ],
    faqs: [
      {
        question: 'Do you serve businesses in Bella Vista, Arkansas?',
        answer: 'Yes! We provide comprehensive commercial cleaning services throughout Bella Vista, including all business districts, office parks, retail centers, and commercial areas.',
      },
      {
        question: 'What types of businesses do you clean in Bella Vista?',
        answer: 'We clean all types of commercial facilities in Bella Vista including offices, medical practices, retail stores, restaurants, fitness centers, professional buildings, and community facilities.',
      },
      {
        question: 'Can you accommodate our Bella Vista business schedule?',
        answer: 'Absolutely. We offer flexible scheduling including after-hours, weekend, and early morning cleaning to minimize disruption to your Bella Vista business operations.',
      },
      {
        question: 'Are you insured for work in Bella Vista?',
        answer: 'Yes, Shreve Cleaning is fully insured and bonded. All our staff members are background-checked and professionally trained.',
      },
    ],
    uniqueSellingPoints: [
      {
        title: 'Quality Standards',
        content: 'Bella Vista is known for its high quality of life, and we maintain those same high standards in our cleaning services. Your facility will always reflect the professionalism your business deserves.',
      },
      {
        title: 'Local Service',
        content: 'As a Northwest Arkansas company, we understand Bella Vista\'s business community and are committed to providing responsive, reliable service to our neighbors.',
      },
      {
        title: 'Customized Solutions',
        content: 'Every Bella Vista business is unique. We create customized cleaning plans that match your specific needs, schedule, and budget.',
      },
    ],
  },
  'siloam-springs': {
    slug: 'siloam-springs',
    name: 'Siloam Springs',
    zip: '72761',
    lat: 36.1881,
    lng: -94.5405,
    wikiUrl: 'https://en.wikipedia.org/wiki/Siloam_Springs,_Arkansas',
    metaDescription: 'Commercial cleaning services in Siloam Springs, AR. Office, church, and business cleaning throughout Siloam Springs. Trusted by local businesses. Call (479) 445-3613.',
    heroSubtitle: 'Commercial Cleaning Services in Siloam Springs, Arkansas',
    mainDescription: 'Siloam Springs, Arkansas—home to John Brown University and a vibrant downtown—deserves commercial cleaning services that reflect the community\'s values and standards. Shreve Cleaning provides reliable, professional cleaning for Siloam Springs businesses, churches, and institutions.',
    secondaryDescription: 'From downtown businesses to John Brown University facilities to churches throughout the city, our team understands Siloam Springs\' unique character and delivers cleaning services with the care and professionalism your facility deserves.',
    areas: [
      'Downtown Siloam Springs',
      'John Brown University Area',
      'Business District',
      'Industrial Areas',
      'Church District',
      'Medical Center',
      'Commercial Corridors',
      'Retail Centers',
      'Office Complexes',
      'Community Facilities',
      'North Siloam Springs',
      'South Siloam Springs',
    ],
    services: [
      { title: 'Church Cleaning', desc: 'Respectful cleaning for Siloam Springs churches' },
      { title: 'University Facilities', desc: 'Cleaning for educational buildings and facilities' },
      { title: 'Office Cleaning', desc: 'Professional office and business cleaning' },
      { title: 'Downtown Business Cleaning', desc: 'Historic building and retail space cleaning' },
      { title: 'Medical Office Cleaning', desc: 'Healthcare facility cleaning and sanitization' },
      { title: 'Industrial Cleaning', desc: 'Manufacturing and industrial facility maintenance' },
      { title: 'Restaurant Cleaning', desc: 'Food service establishment cleaning' },
      { title: 'Community Centers', desc: 'Public facility cleaning and maintenance' },
    ],
    faqs: [
      {
        question: 'Do you provide cleaning services in Siloam Springs?',
        answer: 'Yes! We proudly serve all of Siloam Springs including downtown, John Brown University area, and all surrounding business districts and neighborhoods.',
      },
      {
        question: 'Can you clean church facilities in Siloam Springs?',
        answer: 'Absolutely. We have extensive experience with church cleaning and understand the importance of maintaining a welcoming, clean worship environment for your congregation.',
      },
      {
        question: 'Do you clean educational facilities in Siloam Springs?',
        answer: 'Yes, we provide specialized cleaning for educational facilities including classrooms, administrative offices, student centers, and other university and school buildings.',
      },
      {
        question: 'What are your rates for Siloam Springs businesses?',
        answer: 'Our rates are competitive and based on your specific needs. We offer free quotes and work with you to create a cleaning plan that fits your budget. Contact us at (479) 445-3613 for a personalized estimate.',
      },
    ],
    uniqueSellingPoints: [
      {
        title: 'Community Values',
        content: 'Siloam Springs is known for its strong community values and we share those principles. We treat every facility with respect and care, understanding the important role it plays in the community.',
      },
      {
        title: 'Educational Expertise',
        content: 'With experience cleaning educational facilities, we understand the unique needs of schools and universities, including proper protocols for student safety and facility maintenance.',
      },
      {
        title: 'Historic Building Care',
        content: 'Downtown Siloam Springs features beautiful historic buildings that require special care. Our team knows how to clean and maintain these spaces while preserving their character.',
      },
    ],
  },
};

