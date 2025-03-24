
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Separator } from './ui/separator';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* College Info */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h3 className="text-lg font-bold text-primary mb-4">DNR Polytechnic</h3>
            <p className="text-gray-600">Providing quality technical education since 1985</p>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4 text-primary" />
              <span>123 Education Street, Engineering District, 500001</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="h-4 w-4 text-primary" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="h-4 w-4 text-primary" />
              <span>info@dnrpoly.edu</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <h3 className="text-lg font-bold text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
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
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <h3 className="text-lg font-bold text-primary mb-4">Student Resources</h3>
            <ul className="space-y-2">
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
                <Link to="/parent-portal">Parent Portal</Link>
              </li>
            </ul>
          </div>

          {/* Connect with Us */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <h3 className="text-lg font-bold text-primary mb-4">Connect with Us</h3>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-2">Subscribe to Newsletter</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button className="bg-primary text-white px-4 py-2 rounded-r-md hover:bg-primary-hover transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />
        
        <div className="text-center text-gray-600 text-sm">
          <p>© {currentYear} DNR Polytechnic. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <Link to="#" className="hover:text-primary transition-colors duration-200">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary transition-colors duration-200">Terms of Service</Link>
            <Link to="#" className="hover:text-primary transition-colors duration-200">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
