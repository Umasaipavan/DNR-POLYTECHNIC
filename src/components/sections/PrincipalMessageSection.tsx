
import React from 'react';
import { Button } from '@/components/ui/button';

const PrincipalMessageSection: React.FC = () => {
  return (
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
  );
};

export default PrincipalMessageSection;
