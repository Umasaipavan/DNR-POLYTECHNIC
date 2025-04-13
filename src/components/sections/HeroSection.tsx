
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import HeroCarousel from '@/components/HeroCarousel';

interface HeroSectionProps {
  carouselImages: {
    url: string;
    alt: string;
    title?: string;
    description?: string;
  }[];
}

const HeroSection: React.FC<HeroSectionProps> = ({ carouselImages }) => {
  return (
    <section className="pt-20 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left animate-slide-in-left px-4 sm:px-6 lg:px-8 py-12" style={{ animationDelay: '200ms' }}>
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
          
          <div className="animate-fade-in-up h-[500px] px-4 sm:px-6 lg:px-0" style={{ animationDelay: '400ms' }}>
            <HeroCarousel 
              images={carouselImages} 
              autoSlideInterval={5000} 
              className="rounded-tl-3xl rounded-bl-3xl overflow-hidden shadow-2xl h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
