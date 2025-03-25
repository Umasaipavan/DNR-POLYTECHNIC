
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const facilitiesData = [
  {
    title: 'Libraries',
    description: 'Modern libraries equipped with the latest resources and digital databases.',
    details: 'Our libraries are stocked with thousands of books, journals, and digital resources across various disciplines. Students have access to quiet study areas, computer terminals, and research assistance.'
  },
  {
    title: 'Laboratories',
    description: 'State-of-the-art laboratories for practical learning experiences.',
    details: 'We maintain sophisticated laboratories for various disciplines including computer science, electronics, mechanical engineering, and biotechnology. Each laboratory is equipped with modern instruments and equipment for hands-on learning.'
  },
  {
    title: 'Computer Centers',
    description: 'Advanced computing facilities with high-speed internet access.',
    details: 'Our computer centers feature the latest hardware and software resources. Students can access specialized software required for their courses, and high-speed internet is available throughout the campus.'
  },
  {
    title: 'Sports Complex',
    description: 'Comprehensive sports facilities for physical development and recreation.',
    details: 'The sports complex includes indoor and outdoor facilities for cricket, basketball, volleyball, badminton, table tennis, and athletics. We also have a well-equipped gymnasium for fitness enthusiasts.'
  },
  {
    title: 'Cafeteria',
    description: 'Clean and spacious dining areas serving nutritious meals.',
    details: 'Our cafeteria offers a variety of nutritious and affordable food options. The menu is diverse, catering to different dietary preferences, and the facility is maintained with high hygiene standards.'
  },
  {
    title: 'Auditorium',
    description: 'Modern auditorium for events, seminars, and cultural activities.',
    details: 'The auditorium is equipped with advanced audio-visual systems and can accommodate large gatherings. It hosts various events including seminars, workshops, cultural programs, and guest lectures.'
  }
];

const Facilities = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <PageHeader 
          title="Campus Facilities" 
          description="Explore the state-of-the-art facilities at DNR Polytechnic designed to enhance learning and student experience"
        />
        
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilitiesData.map((facility, index) => (
              <Card key={facility.title} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>{facility.title}</CardTitle>
                  <CardDescription>{facility.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{facility.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Facilities;
