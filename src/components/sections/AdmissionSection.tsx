
import React from 'react';
import ApplicationForm from '@/components/ApplicationForm';

interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface AdmissionSectionProps {
  whyChooseUs: WhyChooseUsItem[];
}

const AdmissionSection: React.FC<AdmissionSectionProps> = ({ whyChooseUs }) => {
  return (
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
  );
};

export default AdmissionSection;
