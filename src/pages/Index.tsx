import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  GraduationCap, 
  Calendar, 
  Award, 
  Camera,
  Users
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const featuredLinks = [
  {
    title: 'Courses',
    description: 'Explore our wide range of courses',
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    link: '/courses',
  },
  {
    title: 'Faculty',
    description: 'Meet our experienced faculty members',
    icon: <Users className="h-8 w-8 text-primary" />,
    link: '/faculty',
  },
  {
    title: 'Gallery',
    description: 'View images from our campus and events',
    icon: <Camera className="h-8 w-8 text-primary" />,
    link: '/gallery',
  },
  {
    title: 'Admissions',
    description: 'Learn about the admission process',
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    link: '/admissions',
  },
  {
    title: 'Notice Board',
    description: 'Stay updated with latest announcements',
    icon: <Calendar className="h-8 w-8 text-primary" />,
    link: '/notice-board',
  },
  {
    title: 'Achievements',
    description: 'Celebrate our achievements and awards',
    icon: <Award className="h-8 w-8 text-primary" />,
    link: '/achievements',
  },
];

const stats = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '50+', label: 'Experienced Faculty' },
  { value: '95%', label: 'Placement Rate' },
  { value: '15,000+', label: 'Alumni Network' },
];

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Announcement Bar */}
      <div className="bg-[#001D4A] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-2 md:mb-0">
            <button className="bg-yellow-400 text-black font-medium px-3 py-1 rounded-md flex items-center mr-4">
              <span className="mr-1">📢</span> Announcements
            </button>
            <span className="text-sm md:text-base">Apply Now (Last Date to Apply - 31st March 2025)</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm md:text-base mr-4">MBA-2025 Seat Allotment Results | Vellore | Chennai | Bhopal-Campuse</span>
            <button className="bg-yellow-400 text-black font-medium px-3 py-1 rounded-md flex items-center">
              <span>VIT - Campuses</span>
            </button>
          </div>
        </div>
      </div>
      
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-132px)] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://dnrcet.org/web/wp-content/uploads/2018/12/DNRCET-1.jpg" 
            alt="DNR Polytechnic Campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-white px-4">
          <div className="bg-blue-900 bg-opacity-70 p-6 md:p-10 rounded-lg max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-yellow-400">
              DNR makes it to the <br />
              <span className="text-5xl md:text-6xl lg:text-7xl">World's Top 100 Polytechnics</span>
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="bg-blue-800 bg-opacity-80 p-4 rounded-lg">
                <div className="flex justify-center items-center mb-2">
                  <span className="text-4xl md:text-5xl font-bold text-yellow-400">#142</span>
                </div>
                <p className="text-center text-lg">
                  Engineering & <br />
                  Technology Category
                </p>
              </div>
              
              <div className="bg-blue-800 bg-opacity-80 p-4 rounded-lg">
                <div className="flex justify-center items-center mb-2">
                  <span className="text-4xl md:text-5xl font-bold text-yellow-400">#51-100</span>
                </div>
                <p className="text-center text-lg">
                  Data Science & <br />
                  Artificial Intelligence
                </p>
              </div>
              
              <div className="bg-blue-800 bg-opacity-80 p-4 rounded-lg">
                <div className="flex justify-center items-center mb-2">
                  <span className="text-4xl md:text-5xl font-bold text-yellow-400">#110</span>
                </div>
                <p className="text-center text-lg">
                  Computer Science & <br />
                  Information Systems
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Links */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-up">Explore DNR Polytechnic</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredLinks.map((item, index) => (
              <Card key={item.title} className="border-2 border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 opacity-0 animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader className="pb-2">
                  <div className="mb-2">{item.icon}</div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="ghost" className="mt-2 w-full">
                    <Link to={item.link}>Explore {item.title}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl sm:text-4xl font-bold text-primary">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm sm:text-base text-gray-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
