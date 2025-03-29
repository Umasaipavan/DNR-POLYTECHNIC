
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const campusLifeAreas = [
  {
    title: 'Facilities',
    description: 'Explore our state-of-the-art facilities designed to enhance your learning experience',
    link: '/facilities',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Hostel',
    description: 'Learn about our comfortable and secure hostel accommodations for students',
    link: '/hostel',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Activities',
    description: 'Discover the wide range of extracurricular activities and events organized throughout the year',
    link: '/activities',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Gallery',
    description: 'View photographs from various campus events, activities, and achievements',
    link: '/gallery',
    imageUrl: 'https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
  }
];

const CampusLife = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <PageHeader 
          title="Campus Life" 
          description="Experience the vibrant and enriching campus life at DNR Polytechnic"
        />
        
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Life at DNR Polytechnic</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              At DNR Polytechnic, we believe in providing a holistic environment that nurtures academic excellence, 
              personal growth, and cultural enrichment. Our campus life is vibrant, diverse, and full of opportunities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {campusLifeAreas.map((area, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={area.imageUrl} 
                    alt={area.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{area.title}</CardTitle>
                  <CardDescription>{area.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link to={area.link}>Explore {area.title}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Student Life Philosophy</h3>
            <p className="text-gray-700 mb-4">
              We believe that education extends beyond the classroom. Our approach to campus life is founded on the following principles:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Fostering a sense of community and belonging</li>
              <li>Encouraging student leadership and initiative</li>
              <li>Promoting cultural diversity and inclusivity</li>
              <li>Supporting physical and mental wellbeing</li>
              <li>Providing opportunities for service and civic engagement</li>
            </ul>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default CampusLife;
