
import React, { useEffect } from 'react';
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
  Laptop,
  Lightbulb,
  Target,
  PlayCircle
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import HeroSection from '@/components/sections/HeroSection';
import FeaturedVideoSection from '@/components/sections/FeaturedVideoSection';
import KeyAchievementsSection from '@/components/sections/KeyAchievementsSection';
import AdmissionSection from '@/components/sections/AdmissionSection';
import CareerPathwaysSection from '@/components/sections/CareerPathwaysSection';
import PrincipalMessageSection from '@/components/sections/PrincipalMessageSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FeaturedLinksSection from '@/components/sections/FeaturedLinksSection';
import StatsSection from '@/components/sections/StatsSection';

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

const keyAchievements = [
  {
    title: "Industry Excellence Award 2024",
    description: "Recognized for outstanding industry collaboration and placement record",
    icon: <Award className="h-10 w-10 text-yellow-500" />
  },
  {
    title: "Best Technical Institute",
    description: "Awarded by the State Technical Education Board for three consecutive years",
    icon: <Award className="h-10 w-10 text-yellow-500" />
  },
  {
    title: "Research Excellence",
    description: "Over 150 research papers published by our faculty and students in the past year",
    icon: <BookOpen className="h-10 w-10 text-yellow-500" />
  },
  {
    title: "Smart Campus Initiative",
    description: "Recognized for implementing cutting-edge smart campus technologies",
    icon: <Laptop className="h-10 w-10 text-yellow-500" />
  }
];

const carouselImages = [
  {
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "DNR Polytechnic Campus Main Building",
    title: "Welcome to DNR Polytechnic",
    description: "Leading Technical Education Since 1985"
  },
  {
    url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop",
    alt: "Students in Computer Lab",
    title: "State-of-the-Art Facilities",
    description: "Modern labs equipped with the latest technology"
  },
  {
    url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "Graduation Ceremony",
    title: "Your Future Starts Here",
    description: "95% placement rate with top companies"
  },
  {
    url: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "College Campus",
    title: "Vibrant Campus Life",
    description: "Diverse cultural, sports, and technical activities"
  },
];

const Index = () => {
  useEffect(() => {
    document.body.classList.add('page-entered');
    const staggerItems = document.querySelectorAll('.stagger-item');
    staggerItems.forEach((item, index) => {
      const htmlItem = item as HTMLElement;
      htmlItem.style.animationDelay = `${(index + 1) * 100}ms`;
    });
    
    return () => {
      document.body.classList.remove('page-entered');
    };
  }, []);
  
  return (
    <div className="page-transition-wrapper overflow-hidden min-h-screen flex flex-col">
      <SEO />
      <Navbar />
      
      <HeroSection carouselImages={carouselImages} />
      <FeaturedVideoSection />
      <KeyAchievementsSection achievements={keyAchievements} />
      <AdmissionSection whyChooseUs={whyChooseUs} />
      <CareerPathwaysSection />
      <PrincipalMessageSection />
      <TestimonialsSection testimonials={testimonials} />
      <FeaturedLinksSection featuredLinks={featuredLinks} />
      <StatsSection stats={stats} />
      
      <Footer />
    </div>
  );
};

export default Index;
