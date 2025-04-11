
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white text-gray-800 pt-12 pb-6 border-t border-gray-200">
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
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>123 Education Street, Engineering District, 500001</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+91 9876543210</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>info@dnrpoly.edu</span>
                </div>
              </div>
            </div>
            
            <div className="w-full h-[300px] md:h-[450px] rounded-lg overflow-hidden shadow-md">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7649.326888734607!2d81.48756706977535!3d16.5430801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a362d5e7ef94f99%3A0x3a2b78f9b48493fe!2sSRKR%20Engineering%20College!5e0!3m2!1sen!2sin!4v1744376712710!5m2!1sen!2sin" 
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* College Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2 text-gray-900">DNR Polytechnic</h3>
            <p className="text-gray-600 text-sm">Providing quality technical education since 1985</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2 text-gray-900">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/about">About Us</Link>
              </li>
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/courses">Courses</Link>
              </li>
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/faculty">Faculty</Link>
              </li>
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/gallery">Gallery</Link>
              </li>
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/academic-calendar">Academic Calendar</Link>
              </li>
            </ul>
          </div>

          {/* Student Resources */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2 text-gray-900">Student Resources</h3>
            <ul className="space-y-1 text-sm">
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/resources">Learning Resources</Link>
              </li>
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/notice-board">Notice Board</Link>
              </li>
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/admissions">Admissions</Link>
              </li>
              <li className="hover:text-primary transition-colors duration-200">
                <Link to="/campus-tour">Campus Tour</Link>
              </li>
            </ul>
          </div>

          {/* Connect with Us */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2 text-gray-900">Connect with Us</h3>
            <div className="flex gap-3">
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4">
              <h4 className="text-xs font-semibold mb-2 text-gray-900">Subscribe to Newsletter</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-3 py-1 text-sm border border-gray-300 bg-white rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary text-gray-700 w-full"
                />
                <button className="bg-primary hover:bg-primary/90 text-white px-3 py-1 rounded-r-md transition-colors duration-300 text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center text-gray-500 text-xs pt-6 border-t border-gray-200">
          <p>© {currentYear} DNR Polytechnic. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2">
            <Link to="#" className="hover:text-primary transition-colors duration-200 text-xs">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary transition-colors duration-200 text-xs">Terms of Service</Link>
            <Link to="#" className="hover:text-primary transition-colors duration-200 text-xs">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
