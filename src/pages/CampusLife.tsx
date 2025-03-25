
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Home, Activity } from 'lucide-react';

const campusLifeAreas = [
  {
    title: "Facilities",
    description: "Explore our state-of-the-art campus facilities designed for optimal learning and student comfort",
    icon: <MapPin className="h-8 w-8 text-primary" />,
    link: "/facilities",
    buttonText: "View Facilities"
  },
  {
    title: "Hostel",
    description: "Discover comfortable and secure accommodation options for students on campus",
    icon: <Home className="h-8 w-8 text-primary" />,
    link: "/hostel",
    buttonText: "Hostel Details"
  },
  {
    title: "Activities",
    description: "Engage in a variety of extracurricular activities that enhance your college experience",
    icon: <Activity className="h-8 w-8 text-primary" />,
    link: "/activities",
    buttonText: "Explore Activities"
  },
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
          <div className="grid md:grid-cols-3 gap-8">
            {campusLifeAreas.map((area) => (
              <Card key={area.title} className="hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]">
                <CardHeader>
                  <div className="mb-4">{area.icon}</div>
                  <CardTitle>{area.title}</CardTitle>
                  <CardDescription>{area.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link to={area.link}>{area.buttonText}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
        
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50 rounded-lg">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Campus Gallery</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get a glimpse of our beautiful campus through our photo gallery
            </p>
          </div>
          <div className="text-center">
            <Button asChild size="lg">
              <Link to="/gallery">Visit Gallery</Link>
            </Button>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default CampusLife;
