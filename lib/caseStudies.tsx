export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  location: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial?: {
    quote: string;
    author: string;
    title: string;
  };
  services: string[];
  facilitySize?: string;
  timeline?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'bentonville-medical-office',
    client: 'Bentonville Family Medicine',
    industry: 'Healthcare',
    location: 'Bentonville, Arkansas',
    challenge: 'A busy medical practice with 15 exam rooms was struggling with inconsistent cleaning from their previous provider. Patient-facing areas weren\'t always ready for the day, and the office manager was spending hours coordinating cleaners and addressing quality issues.',
    solution: 'Shreve Cleaning implemented a comprehensive after-hours cleaning program with HIPAA-trained staff. We established detailed cleaning protocols for exam rooms, waiting areas, and patient restrooms, using hospital-grade disinfectants and color-coded systems to prevent cross-contamination.',
    results: [
      'Zero patient complaints about cleanliness in 12 months',
      'Office manager reclaimed 8+ hours per month previously spent on cleaning coordination',
      'Perfect health inspection score on recent audit',
      'Staff satisfaction with facility cleanliness increased from 6/10 to 9.5/10',
      '100% on-time performance with no missed cleanings',
    ],
    testimonial: {
      quote: 'Shreve Cleaning understands healthcare. They\'re reliable, thorough, and respectful of patient privacy. Our office has never looked better, and I no longer worry about whether it will be ready each morning.',
      author: 'Dr. Sarah Mitchell',
      title: 'Physician & Practice Owner',
    },
    services: ['Medical Office Cleaning', 'Exam Room Sanitization', 'Daily Disinfection', 'Restroom Services'],
    facilitySize: '5,000 sq ft',
    timeline: 'Ongoing since January 2023',
  },
  {
    slug: 'rogers-distribution-center',
    client: 'Rogers Distribution Center',
    industry: 'Manufacturing & Industrial',
    location: 'Rogers, Arkansas',
    challenge: 'A 150,000 sq ft distribution center was facing safety concerns due to inadequate floor cleaning. Oil and debris buildup was creating slip hazards, and the facility had received OSHA citations. Previous cleaning company couldn\'t keep up with the scale and demands.',
    solution: 'Shreve Cleaning deployed industrial-grade equipment including ride-on sweepers and scrubbers. We established a comprehensive safety-focused cleaning program with daily floor care, weekly deep cleaning, and immediate spill response protocols. Staff received OSHA safety training specific to warehouse environments.',
    results: [
      'Zero OSHA violations in 18 months since program implementation',
      '75% reduction in slip/fall incidents',
      'Floor cleaning completed 40% faster with industrial equipment',
      'Improved employee morale and safety perception',
      'Facility passed rigorous third-party safety audit',
    ],
    testimonial: {
      quote: 'Safety is our top priority, and Shreve Cleaning delivers. Their industrial cleaning expertise and professional equipment have made a dramatic difference in our facility. The OSHA citations are gone, and more importantly, our team feels safer.',
      author: 'Mike Johnson',
      title: 'Facility Manager',
    },
    services: ['Warehouse Cleaning', 'Industrial Floor Care', 'Safety-Focused Cleaning', 'Loading Dock Maintenance'],
    facilitySize: '150,000 sq ft',
    timeline: 'Ongoing since March 2022',
  },
  {
    slug: 'fayetteville-office-building',
    client: 'Fayetteville Professional Center',
    industry: 'Corporate Office',
    location: 'Fayetteville, Arkansas',
    challenge: 'A three-story office building with multiple tenants was receiving complaints about restroom cleanliness, trash overflow, and inconsistent common area maintenance. Tenant satisfaction was declining, and two tenants were considering not renewing leases due to facility conditions.',
    solution: 'Shreve Cleaning created a customized cleaning schedule addressing peak usage times. We implemented twice-daily restroom checks, upgraded to touchless restroom fixtures and dispensers, established a tenant feedback system, and assigned a dedicated account manager for immediate issue resolution.',
    results: [
      'Tenant satisfaction scores increased from 5.2/10 to 8.7/10',
      'Both at-risk tenants renewed leases',
      'Building achieved 98% occupancy (up from 87%)',
      'Property manager reports zero cleaning-related complaints in 6 months',
      'Building received "Best Maintained Property" award from local real estate association',
    ],
    testimonial: {
      quote: 'The turnaround has been remarkable. Our tenants are happy, our building looks professional, and we\'re attracting quality businesses because of how well-maintained the property is. Shreve Cleaning was the solution we needed.',
      author: 'Jennifer Martinez',
      title: 'Property Manager',
    },
    services: ['Office Cleaning', 'Restroom Services', 'Common Area Maintenance', 'Tenant Support'],
    facilitySize: '45,000 sq ft (3 floors)',
    timeline: 'Ongoing since August 2022',
  },
  {
    slug: 'springdale-church',
    client: 'Springdale Community Church',
    industry: 'Faith Facility',
    location: 'Springdale, Arkansas',
    challenge: 'A growing church with 800+ weekend attendees was relying on volunteers for cleaning, but quality was inconsistent and volunteer burnout was high. The church leadership wanted to free up volunteers for ministry work while ensuring the facility always looked its best for visitors and members.',
    solution: 'Shreve Cleaning designed a comprehensive cleaning program respecting the church\'s budget constraints. We provide thorough weekly cleaning of worship areas, classrooms, restrooms, and common spaces, with special attention before services. We also handle deep cleaning projects quarterly and coordinate extra cleaning for special events.',
    results: [
      'Volunteer hours redirected to 12+ ministry programs',
      'Visitor survey scores for "facility cleanliness" increased from 7.8/10 to 9.6/10',
      '23% increase in first-time visitor return rate (facility quality cited as factor)',
      'Staff and volunteers report significant stress reduction',
      'Budget impact was less than expected due to savings on cleaning supplies and equipment',
    ],
    testimonial: {
      quote: 'Switching to Shreve Cleaning was one of the best decisions we\'ve made. Our volunteers are serving in areas of their passion instead of feeling obligated to clean, and our facility has never looked better. Visitors consistently comment on how welcoming and clean our church is.',
      author: 'Pastor David Thompson',
      title: 'Senior Pastor',
    },
    services: ['Church Cleaning', 'Worship Area Care', 'Event Setup & Cleanup', 'Quarterly Deep Cleaning'],
    facilitySize: '22,000 sq ft',
    timeline: 'Ongoing since June 2021',
  },
  {
    slug: 'bentonville-retail-store',
    client: 'Bentonville Outdoor Outfitters',
    industry: 'Retail',
    location: 'Bentonville, Arkansas',
    challenge: 'A specialty outdoor retail store was struggling with cleanliness during peak tourist season. Floors stayed dirty throughout the day, restrooms were overwhelmed during busy periods, and the owner was concerned about negative online reviews mentioning facility conditions.',
    solution: 'Shreve Cleaning implemented a hybrid cleaning schedule: comprehensive after-hours cleaning nightly, plus mid-day touchups during peak season focusing on restrooms, entryways, and high-traffic floor areas. We also established an on-call rapid response for unexpected needs.',
    results: [
      'Online review rating increased from 3.8 to 4.6 stars (cleanliness frequently mentioned)',
      'Zero negative reviews mentioning cleanliness in 9 months',
      'Store traffic increased 18% (owner attributes partly to improved appearance)',
      'Employee satisfaction improved (staff no longer cleaning during work hours)',
      'Store won "Best Retail Experience" local award',
    ],
    testimonial: {
      quote: 'In retail, your store is your brand. Shreve Cleaning understands this. They keep our store looking great even during our busiest days, and customers notice. The investment in professional cleaning has paid off in better reviews, more traffic, and higher sales.',
      author: 'Tom Anderson',
      title: 'Store Owner',
    },
    services: ['Retail Store Cleaning', 'Daily Floor Care', 'Restroom Services', 'Mid-Day Touchups'],
    facilitySize: '8,500 sq ft',
    timeline: 'Ongoing since April 2023',
  },
  {
    slug: 'rogers-elementary-school',
    client: 'Rogers Elementary School',
    industry: 'Education',
    location: 'Rogers, Arkansas',
    challenge: 'A public elementary school with 450 students needed reliable cleaning that met health standards while working within a tight school district budget. The previous contractor had quality issues, and the school had failed a surprise health inspection, causing parent concern.',
    solution: 'Shreve Cleaning created a child-safe cleaning program using non-toxic products and after-hours schedules. We prioritized high-touch surfaces, restrooms, and cafeteria areas. We implemented checklists and quality controls, and assigned a dedicated supervisor to ensure consistency.',
    results: [
      'Passed follow-up health inspection with perfect score',
      'Student illness-related absences decreased 22% year-over-year',
      'Parent satisfaction surveys showed 94% approval of facility cleanliness',
      'Principal reports significant reduction in time spent on facility concerns',
      'School district is now considering Shreve Cleaning for other campuses',
    ],
    testimonial: {
      quote: 'The health of our students is paramount. Shreve Cleaning takes this seriously. Since they started, we\'ve seen fewer kids getting sick, our facility looks great for parents and visitors, and I can focus on education instead of cleaning issues.',
      author: 'Principal Rebecca Williams',
      title: 'School Principal',
    },
    services: ['School Cleaning', 'Child-Safe Products', 'Cafeteria Sanitization', 'High-Touch Disinfection'],
    facilitySize: '35,000 sq ft',
    timeline: 'Ongoing since September 2022',
  },
];

export const getCaseStudyBySlug = (slug: string): CaseStudy | undefined => {
  return caseStudies.find(study => study.slug === slug);
};

export const getCaseStudiesByIndustry = (industry: string): CaseStudy[] => {
  return caseStudies.filter(study => study.industry.toLowerCase().includes(industry.toLowerCase()));
};

