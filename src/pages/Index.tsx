
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  GraduationCap, 
  Calendar, 
  Award, 
  Camera,
  Users,
  CheckCircle,
  ArrowRight,
  Briefcase,
  Building,
  Globe,
  Zap,
  Star,
  Trophy,
  BookMarked,
  Laptop,
  Lightbulb,
  Target
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ApplicationForm from '@/components/ApplicationForm';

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

const whyChooseUs = [
  {
    title: "Industry-Relevant Curriculum",
    description: "Our courses are designed in collaboration with industry experts to ensure students learn skills that are in demand.",
    icon: <Briefcase className="h-12 w-12 p-2 bg-blue-100 text-blue-600 rounded-xl" />
  },
  {
    title: "State-of-the-Art Infrastructure",
    description: "Modern laboratories, smart classrooms, and advanced equipment provide an optimal learning environment.",
    icon: <Building className="h-12 w-12 p-2 bg-green-100 text-green-600 rounded-xl" />
  },
  {
    title: "Global Exposure",
    description: "International collaborations, guest lectures, and exchange programs offer students a global perspective.",
    icon: <Globe className="h-12 w-12 p-2 bg-purple-100 text-purple-600 rounded-xl" />
  },
  {
    title: "Hands-on Learning",
    description: "Practical training, workshops, and internships help students apply theoretical knowledge to real-world scenarios.",
    icon: <Zap className="h-12 w-12 p-2 bg-orange-100 text-orange-600 rounded-xl" />
  }
];

const testimonials = [
  {
    content: "Studying at DNR Polytechnic was a transformative experience. The faculty's dedication and industry-focused curriculum prepared me well for my career in software development.",
    author: "Rajesh Kumar",
    position: "Software Engineer, Tech Innovations",
    batch: "2021 Graduate"
  },
  {
    content: "The practical training I received at DNR helped me stand out in the job market. The campus facilities are excellent, and the career guidance was invaluable.",
    author: "Priya Sharma",
    position: "System Architect, Nexus Solutions",
    batch: "2020 Graduate"
  },
  {
    content: "DNR Polytechnic provided me with not just technical knowledge but also soft skills that are crucial in today's workplace. The industry connections helped me secure a great position right after graduation.",
    author: "Anand Mehta",
    position: "Network Administrator, Global Networks",
    batch: "2022 Graduate"
  }
];

// New section: Key achievements
const keyAchievements = [
  {
    title: "Industry Excellence Award 2024",
    description: "Recognized for outstanding industry collaboration and placement record",
    icon: <Trophy className="h-10 w-10 text-yellow-500" />
  },
  {
    title: "Best Technical Institute",
    description: "Awarded by the State Technical Education Board for three consecutive years",
    icon: <Star className="h-10 w-10 text-yellow-500" />
  },
  {
    title: "Research Excellence",
    description: "Over 150 research papers published by our faculty and students in the past year",
    icon: <BookMarked className="h-10 w-10 text-yellow-500" />
  },
  {
    title: "Smart Campus Initiative",
    description: "Recognized for implementing cutting-edge smart campus technologies",
    icon: <Laptop className="h-10 w-10 text-yellow-500" />
  }
];

// New section: Student success stories
const successStories = [
  {
    name: "Kiran Reddy",
    achievement: "Founded a successful startup valued at $5 million after graduation",
    course: "Computer Engineering",
    year: "2019",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Meena Patel",
    achievement: "Received the National Young Innovator Award for her work in renewable energy",
    course: "Electrical Engineering",
    year: "2020",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Vijay Singh",
    achievement: "Secured a position at a Fortune 500 company with the highest package in college history",
    course: "Mechanical Engineering",
    year: "2021",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  }
];

// New section: Industry partners
const industryPartners = [
  {
    name: "TechSolutions Global",
    logo: "https://placehold.co/200x100/e2e8f0/475569?text=TechSolutions",
    description: "Strategic partner for internships and research collaboration"
  },
  {
    name: "Nexus Innovations",
    logo: "https://placehold.co/200x100/e2e8f0/475569?text=Nexus",
    description: "Primary campus recruitment partner"
  },
  {
    name: "FutureTech Inc.",
    logo: "https://placehold.co/200x100/e2e8f0/475569?text=FutureTech",
    description: "Joint curriculum development and faculty training"
  },
  {
    name: "GlobalSoft Systems",
    logo: "https://placehold.co/200x100/e2e8f0/475569?text=GlobalSoft",
    description: "Scholarship and research funding partner"
  }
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
      <section className="pt-24 md:pt-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Enhanced Grid Pattern Background */}
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 w-full py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left animate-slide-in-left" style={{ animationDelay: '200ms' }}>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">Leading Technical Education Since 1985</span>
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
                  <Link to="/campus-tour">Campus Tour</Link>
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-6 items-center">
                <div className="flex gap-2 items-center">
                  <CheckCircle className="text-green-500 h-5 w-5" />
                  <span className="text-gray-700">AICTE Approved</span>
                </div>
                <div className="flex gap-2 items-center">
                  <CheckCircle className="text-green-500 h-5 w-5" />
                  <span className="text-gray-700">ISO 9001:2015 Certified</span>
                </div>
                <div className="flex gap-2 items-center">
                  <CheckCircle className="text-green-500 h-5 w-5" />
                  <span className="text-gray-700">5 Star Rating</span>
                </div>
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
      
      {/* New Section: Key Achievements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Key Achievements</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Excellence is not just a goal but a continuous journey at DNR Polytechnic
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {keyAchievements.map((achievement, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="flex justify-center mb-4">
                  {achievement.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Application & Admission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Begin Your Journey With Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Take the first step towards your successful career. Apply now for the upcoming academic year.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="bg-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-blue-800">Why Choose DNR Polytechnic?</h3>
              
              <div className="space-y-6">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>
      
      {/* New Section: Student Success Stories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Student Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our alumni are making significant contributions across various industries
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{story.name}</h3>
                  <p className="text-sm text-blue-600 mb-3">{story.course}, {story.year}</p>
                  <p className="text-gray-600 mb-4">{story.achievement}</p>
                  <Button variant="outline" size="sm" className="w-full">Read Full Story</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Principal's Message Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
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
      
      {/* New Section: Career Pathways */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Career Pathways</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our programs open doors to diverse and rewarding career opportunities
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-bl-full -mr-12 -mt-12 transition-all duration-300 group-hover:bg-blue-200"></div>
              <div className="relative">
                <div className="bg-blue-100 p-3 rounded-full inline-flex mb-6">
                  <Laptop className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Technology & IT</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Software Development</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Network Administration</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Cybersecurity</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Cloud Computing</span>
                  </li>
                </ul>
                <Button className="mt-6 bg-blue-600 hover:bg-blue-700">Explore Courses</Button>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-100 rounded-bl-full -mr-12 -mt-12 transition-all duration-300 group-hover:bg-green-200"></div>
              <div className="relative">
                <div className="bg-green-100 p-3 rounded-full inline-flex mb-6">
                  <Lightbulb className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Engineering & Design</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Mechanical Engineering</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Electrical Systems</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Civil Engineering</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>CAD/CAM Specialist</span>
                  </li>
                </ul>
                <Button className="mt-6 bg-green-600 hover:bg-green-700">Explore Courses</Button>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100 rounded-bl-full -mr-12 -mt-12 transition-all duration-300 group-hover:bg-purple-200"></div>
              <div className="relative">
                <div className="bg-purple-100 p-3 rounded-full inline-flex mb-6">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Business & Management</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Project Management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Quality Assurance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Supply Chain Management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Operations Management</span>
                  </li>
                </ul>
                <Button className="mt-6 bg-purple-600 hover:bg-purple-700">Explore Courses</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* New Section: Industry Partners */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Industry Partners</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We collaborate with leading companies to provide students with industry exposure and opportunities
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {industryPartners.map((partner, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg text-center flex flex-col items-center hover:shadow-md transition-shadow">
                <img src={partner.logo} alt={partner.name} className="h-16 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-1">{partner.name}</h3>
                <p className="text-sm text-gray-600">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Students Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from our alumni about their experiences at DNR Polytechnic
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4 text-gray-600 italic">"{testimonial.content}"</div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-800">{testimonial.author}</span>
                  <span className="text-sm text-gray-600">{testimonial.position}</span>
                  <span className="text-xs text-blue-600 mt-1">{testimonial.batch}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Links with enhanced animation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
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
      <section className="py-16 bg-blue-50">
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
