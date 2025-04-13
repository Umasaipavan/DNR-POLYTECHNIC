
import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Building, Laptop } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FeaturedVideoSection: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Discover Our Campus</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a virtual tour of our facilities and see why DNR Polytechnic is the perfect place to start your career
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group overflow-hidden rounded-xl shadow-xl">
            <div className="aspect-w-16 aspect-h-9 bg-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                alt="Campus Video Preview" 
                className="w-full h-full object-cover brightness-[0.8] group-hover:brightness-[0.7] transition-all duration-300"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                <PlayCircle className="h-16 w-16 text-white drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-white text-xl font-bold">Campus Life at DNR Polytechnic</h3>
              <p className="text-white/80 text-sm">4:32 • Virtual Campus Tour</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Experience Campus Life</h3>
            <p className="text-gray-600">
              Our vibrant campus is designed to provide a holistic learning environment. From state-of-the-art laboratories to modern classrooms, our facilities are equipped with the latest technology to ensure students receive the best education possible.
            </p>
            <p className="text-gray-600">
              Beyond academics, we offer various extracurricular activities, sports facilities, and cultural events to ensure students have a well-rounded college experience.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Building className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Modern Infrastructure</h4>
                  <p className="text-sm text-gray-500">State-of-the-art facilities</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Laptop className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Smart Classrooms</h4>
                  <p className="text-sm text-gray-500">Interactive learning</p>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <Button asChild className="w-full sm:w-auto">
                <Link to="/campus-tour">Explore Full Campus Tour</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedVideoSection;
