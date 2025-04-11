
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white text-gray-800 pt-16 pb-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-8">
                We're always happy to hear from prospective students, parents, and partners.
                Visit our campus or reach out to us through any of the channels below.
              </p>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span>123 Education Street, Engineering District, 500001</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <span>+91 9876543210</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <span>info@dnrpoly.edu</span>
                </div>
              </div>
              
              <div className="mt-8">
                <Button asChild variant="outline" className="rounded-full text-blue-600 border-blue-600 hover:bg-blue-50">
                  <Link to="/contact">
                    Contact Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="w-full h-[300px] md:h-[450px] rounded-lg overflow-hidden shadow-md">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3824.7982622139734!2d81.51716907491466!3d16.53627928421293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37d3a1c98be8d1%3A0xd54189dc16f3a455!2sDNR%20College%20(Autonomous)!5e0!3m2!1sen!2sin!4v1744387845173!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="DNR Polytechnic Location"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* College Info */}
          <div>
            <div className="mb-6">
              <img 
                src="/lovable-uploads/d0fce339-752b-4d67-ab0a-8d6c24463025.png" 
                alt="DNR Polytechnic Logo" 
                className="h-12 w-auto" 
              />
            </div>
            <p className="text-gray-600 text-sm mb-4">Providing quality technical education since 1985</p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-900">Quick Links</h3>
            <ul className="space-y-2">
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/about" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  About Us
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/courses" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Courses
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/faculty" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Faculty
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/gallery" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Gallery
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/academic-calendar" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Academic Calendar
                </Link>
              </li>
            </ul>
          </div>

          {/* Student Resources */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-900">Student Resources</h3>
            <ul className="space-y-2">
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/resources" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Learning Resources
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/notice-board" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Notice Board
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/admissions" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Admissions
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/campus-tour" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Campus Tour
                </Link>
              </li>
              <li className="hover:text-blue-600 transition-colors duration-200">
                <Link to="/facilities" className="flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2" />
                  Facilities
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-900">Newsletter</h3>
            <p className="text-gray-600 text-sm mb-4">
              Subscribe to our newsletter to receive the latest updates, news, and events from DNR Polytechnic.
            </p>
            <div className="mt-4">
              <div className="flex flex-col space-y-2">
                <Input 
                  type="email" 
                  placeholder="Your email address" 
                  className="rounded-md border-gray-300"
                />
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                By subscribing, you agree to our privacy policy and consent to receive updates from our institution.
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} DNR Polytechnic. All rights reserved.
            </p>
            
            <div className="flex justify-center gap-4">
              <Link to="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-xs">Privacy Policy</Link>
              <Link to="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-xs">Terms of Service</Link>
              <Link to="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-xs">Cookie Policy</Link>
            </div>
            
            <p className="text-gray-500 text-xs text-center md:text-right">
              Designed & Developed with ❤️ by DNR Tech Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
