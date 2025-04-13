
import React from 'react';
import { Link } from 'react-router-dom';
import { Laptop, Lightbulb, Target, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CareerPathwaysSection: React.FC = () => {
  return (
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
  );
};

export default CareerPathwaysSection;
