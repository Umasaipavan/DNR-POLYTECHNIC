
import React from 'react';

interface Testimonial {
  content: string;
  author: string;
  position: string;
  batch: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  return (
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
  );
};

export default TestimonialsSection;
