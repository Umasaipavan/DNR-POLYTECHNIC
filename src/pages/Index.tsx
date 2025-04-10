
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  GraduationCap, 
  Calendar, 
  Award, 
  Camera,
  Users,
  Map,
  Headphones,
  MousePointer360,
  Info
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CampusTourPreview from '@/components/CampusTourPreview';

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
  // Enhanced page entrance animation effect
  useEffect(() => {
    // Add a class to the body when the page loads
    document.body.classList.add('page-entered');
    
    // Add staggered animations to elements
    const staggerItems = document.querySelectorAll('.stagger-item');
    staggerItems.forEach((item, index) => {
      // Fix: Type casting HTMLElement to access style property
      const htmlItem = item as HTMLElement;
      htmlItem.style.animationDelay = `${(index + 1) * 100}ms`;
    });
    
    return () => {
      // Remove the class when the component unmounts
      document.body.classList.remove('page-entered');
    };
  }, []);
  
  return (
    <div className="page-transition-wrapper">
      <Navbar />
      
      {/* Hero Section with Enhanced Grid Pattern Background */}
      <section className="pt-20 md:pt-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden min-h-[80vh] flex items-center">
        {/* Enhanced Grid Pattern Background */}
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 w-full py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left animate-slide-in-left" style={{ animationDelay: '200ms' }}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6 leading-tight">
                Welcome to DNR Polytechnic
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8">
                Empowering students with knowledge and skills for a successful career in technology and engineering
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <Button asChild size="lg" className="transition-all duration-300 hover:scale-105 shadow-lg bg-blue-700 hover:bg-blue-800">
                  <Link to="/admissions">Apply Now</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="transition-all duration-300 hover:scale-105 border-blue-700 text-blue-700 hover:bg-blue-50">
                  <Link to="/campus-tour">Virtual Tour</Link>
                </Button>
              </div>
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                  alt="Campus View" 
                  className="w-full h-auto rounded-lg" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-xl font-bold">Discover Our Campus</p>
                  <p className="text-sm">State-of-the-art facilities for quality education</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Principal's Message Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-up">Principal's Message</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="relative w-full max-w-md mx-auto rounded-xl overflow-hidden shadow-xl transform hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src="/lovable-uploads/54e8c981-cb88-48a9-a2a8-a5ac7a5e8fd7.png" 
                  alt="Principal" 
                  className="w-full h-auto" 
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                  <h3 className="text-xl font-bold text-white">Dr. R. Venkatesh</h3>
                  <p className="text-white text-sm">Principal, DNR Polytechnic</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <blockquote className="border-l-4 border-blue-600 pl-4 italic text-lg text-gray-700">
                "At DNR Polytechnic, we believe in nurturing not just technical skills but also ethical values and leadership qualities. Our commitment is to provide an educational environment that fosters innovation, critical thinking, and practical application of knowledge."
              </blockquote>
              <p className="text-gray-600">
                Our institution stands as a beacon of quality technical education with state-of-the-art infrastructure and experienced faculty. We focus on providing hands-on training and industry exposure to ensure our students are well-prepared for the challenges of the professional world.
              </p>
              <p className="text-gray-600">
                I welcome you to join our vibrant community and embark on a journey of learning and growth. Together, we can build a future where technology and human values go hand in hand to create a better society.
              </p>
              <div className="pt-4">
                <Button variant="outline" className="hover:bg-blue-50">Read Full Message</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Interactive Campus Tour Feature */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold mb-4 animate-fade-up">Experience Our Campus Virtually</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our state-of-the-art facilities and vibrant campus life through our interactive 360° virtual tour
            </p>
          </div>
          
          <CampusTourPreview />
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <MousePointer360 className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold">360° Panoramic Views</h3>
              </div>
              <p className="text-gray-600">
                Immerse yourself in full 360-degree views of our campus facilities, from modern classrooms to state-of-the-art laboratories.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <Info className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold">Interactive Hotspots</h3>
              </div>
              <p className="text-gray-600">
                Click on interactive points throughout the tour to learn more about specific locations with detailed information and media.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <Headphones className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold">Guided Audio Tour</h3>
              </div>
              <p className="text-gray-600">
                Follow along with our narrated audio guide that provides insights about our campus history, facilities, and student life.
              </p>
            </div>
          </div>
          
          <div className="mt-10 text-center">
            <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800">
              <Link to="/campus-tour">Start Full Campus Tour</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Featured Links with enhanced animation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-up">Explore DNR Polytechnic</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredLinks.map((item, index) => (
              <Card key={item.title} className="border-2 border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 stagger-item">
                <CardHeader className="pb-2">
                  <div className="mb-2">{item.icon}</div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="ghost" className="mt-2 w-full hover:bg-blue-50 hover:text-blue-700">
                    <Link to={item.link}>Explore {item.title}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section with enhanced animation */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center stagger-item"
              >
                <p className="text-3xl sm:text-4xl font-bold text-blue-700">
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
