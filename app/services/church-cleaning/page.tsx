import React from 'react';
import { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Church Cleaning Services Springdale, Fayetteville | Northwest Arkansas',
  description: 'Professional church and religious facility cleaning in Northwest Arkansas. Respectful, thorough cleaning services for churches in Springdale, Fayetteville, Rogers, and Bentonville. Call (479) 445-3613.',
  keywords: ['church cleaning Springdale', 'church cleaning Fayetteville', 'religious facility cleaning NWA', 'church janitorial services Northwest Arkansas', 'worship center cleaning'],
};

const services = [
  'Sanctuary and worship area cleaning',
  'Fellowship hall and common area maintenance',
  'Restroom cleaning and sanitization',
  'Kitchen and food preparation area cleaning',
  'Classroom and nursery cleaning',
  'Floor care (carpet, tile, hardwood)',
  'Window and glass cleaning',
  'Pew and seating area cleaning',
  'Entryway and vestibule maintenance',
  'Special event cleaning services',
];

export default function ChurchCleaningPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Church Cleaning Services in Northwest Arkansas
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8">
              Respectful and thorough cleaning services for churches and religious facilities in Springdale, Fayetteville, Rogers, Bentonville, and throughout NWA
            </p>
            <a
              href="tel:4794453613"
              className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <FaPhone />
              <span>Call (479) 445-3613</span>
            </a>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Maintaining a Welcoming House of Worship"
              className="mb-12"
            />
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                Your church is more than just a building—it's a sacred space where your community gathers to worship, 
                celebrate, and connect. Shreve Cleaning understands the importance of maintaining a clean, welcoming 
                environment for your congregation and visitors.
              </p>
              <p>
                We provide specialized church cleaning services throughout Northwest Arkansas, treating your facility 
                with the respect and care it deserves. From weekly maintenance to special event preparation, our 
                experienced team ensures your church always looks its best for services, weddings, funerals, and 
                community events in Springdale, Fayetteville, Rogers, and Bentonville.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Our Church Cleaning Services Include"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <div key={service} className="flex items-start space-x-3">
                  <FaCheckCircle className="text-green-600 text-xl mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Why Churches in Northwest Arkansas Trust Shreve Cleaning"
              className="mb-12"
            />
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Respectful and Reliable Service</h3>
                <p className="text-gray-700">
                  We understand that churches are sacred spaces with unique needs. Our team treats your facility with 
                  the utmost respect, working carefully around religious artifacts, artwork, and sensitive areas. We're 
                  reliable, professional, and committed to maintaining the sanctity of your worship space.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Flexible Scheduling Around Services</h3>
                <p className="text-gray-700">
                  We know your church has a busy schedule with services, Bible studies, youth groups, and community 
                  events. That's why we offer flexible cleaning schedules that work around your activities. Whether 
                  you need cleaning after Sunday services or during the week, we accommodate your needs throughout 
                  Springdale, Fayetteville, Rogers, and Bentonville.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Special Event Support</h3>
                <p className="text-gray-700">
                  Hosting a wedding, funeral, holiday service, or special event? We provide additional cleaning services 
                  to ensure your church looks perfect for these important occasions. Our team can prepare your facility 
                  before events and provide quick cleanup afterward, so you can focus on serving your community.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Budget-Friendly Options</h3>
                <p className="text-gray-700">
                  We understand that churches operate on tight budgets. That's why we offer competitive pricing and 
                  flexible service plans that fit your financial constraints without compromising on quality. We're 
                  committed to serving religious communities across Northwest Arkansas with affordable, professional 
                  cleaning services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Keep Your Church Clean and Welcoming
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Contact us for a free consultation and customized cleaning plan for your church
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:4794453613"
              className="btn-call inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <FaPhone />
              <span>Call (479) 445-3613</span>
            </a>
            <Button href="/contact" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
              Request a Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

