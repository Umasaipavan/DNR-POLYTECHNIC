
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Users, Award, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';

// Sample course data
const coursesData = [
  {
    id: '1',
    title: 'Diploma in Computer Science Engineering',
    description: 'Learn programming, data structures, algorithms, and computer architecture for a successful tech career.',
    duration: '3 years',
    capacity: '120 seats',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop',
    featured: true
  },
  {
    id: '2',
    title: 'Diploma in Electrical Engineering',
    description: 'Study electrical circuits, power systems, electronics, and control systems for various industries.',
    duration: '3 years',
    capacity: '60 seats',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop',
    featured: false
  },
  {
    id: '3',
    title: 'Diploma in Mechanical Engineering',
    description: 'Explore design, manufacturing, thermodynamics, and materials science for engineering applications.',
    duration: '3 years',
    capacity: '60 seats',
    image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?q=80&w=2070&auto=format&fit=crop',
    featured: false
  },
  {
    id: '4',
    title: 'Diploma in Civil Engineering',
    description: 'Master structural design, construction materials, surveying, and project management skills.',
    duration: '3 years',
    capacity: '60 seats',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop',
    featured: false
  },
  {
    id: '5',
    title: 'Diploma in Electronics & Communication',
    description: 'Study electronic devices, communication systems, signal processing, and embedded systems design.',
    duration: '3 years',
    capacity: '60 seats',
    image: 'https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=2070&auto=format&fit=crop',
    featured: true
  },
  {
    id: '6',
    title: 'Diploma in Information Technology',
    description: 'Learn database management, software development, networking, and IT infrastructure management.',
    duration: '3 years',
    capacity: '60 seats',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop',
    featured: false
  }
];

const Courses = () => {
  return (
    <>
      <SEO 
        title="Courses & Programs | DNR Polytechnic"
        description="Explore our diverse range of diploma programs in engineering and technology. Find the right course for your career goals at DNR Polytechnic."
        keywords={[
          'diploma courses',
          'engineering diploma',
          'technical education',
          'computer science diploma',
          'mechanical engineering',
          'electrical engineering',
          'civil engineering',
          'electronics diploma',
          'information technology courses',
          'polytechnic programs',
          'engineering education'
        ]}
        canonical="/courses"
      />
      <Navbar />
      
      <div className="min-h-screen pb-16">
        <PageHeader 
          title="Our Courses & Programs" 
          description="Explore our comprehensive range of diploma programs designed to prepare you for successful careers in engineering and technology."
          image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          {/* Featured Courses */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Programs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {coursesData.filter(course => course.featured).map((course) => (
                <Card key={course.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={course.image} 
                      alt={course.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                    <CardDescription className="text-gray-600 mt-2">
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1 text-blue-600" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1 text-blue-600" />
                        <span>{course.capacity}</span>
                      </div>
                      <div className="flex items-center">
                        <Award className="h-4 w-4 mr-1 text-blue-600" />
                        <span>Certification</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="default" className="w-full">
                      <Link to={`/courses/${course.id}`} className="flex items-center justify-center">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>

          {/* All Courses */}
          <h2 className="text-2xl font-bold text-gray-900 mb-8">All Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coursesData.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1 text-blue-600" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-3 w-3 mr-1 text-blue-600" />
                      <span>{course.capacity}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link to={`/courses/${course.id}`}>View Details</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 bg-blue-50 rounded-xl p-6 sm:p-8">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Want to learn more about our programs?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Our admission counselors are here to help you find the perfect program that aligns with your career goals and interests.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link to="/admissions">Apply Now</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/contact">Contact Admissions</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default Courses;
