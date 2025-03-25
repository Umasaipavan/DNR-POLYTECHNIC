
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#1a365d] text-white relative">
      {/* Background Image with Transparency */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://dnrcet.org/web/wp-content/uploads/2018/12/DNRCET-1.jpg" 
          alt="DNR Polytechnic" 
          className="w-full h-full object-cover opacity-15"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
          {/* College Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2">DNR Polytechnic</h3>
            <p className="text-sm text-gray-300">Providing quality technical education since 1985</p>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <MapPin className="h-4 w-4 text-[#63b3ed]" />
              <span>123 Education Street, Engineering District, 500001</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Phone className="h-4 w-4 text-[#63b3ed]" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Mail className="h-4 w-4 text-[#63b3ed]" />
              <span>info@dnrpoly.edu</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li className="hover:text-[#63b3ed] transition-colors duration-200">
                <Link to="/about">About Us</Link>
              </li>
              <li className="hover:text-[#63b3ed] transition-colors duration-200">
                <Link to="/courses">Courses</Link>
              </li>
              <li className="hover:text-[#63b3ed] transition-colors duration-200">
                <Link to="/faculty">Faculty</Link>
              </li>
              <li className="hover:text-[#63b3ed] transition-colors duration-200">
                <Link to="/gallery">Gallery</Link>
              </li>
            </ul>
          </div>

          {/* Student Resources */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2">Student Resources</h3>
            <ul className="space-y-1 text-sm">
              <li className="hover:text-[#63b3ed] transition-colors duration-200">
                <Link to="/resources">Learning Resources</Link>
              </li>
              <li className="hover:text-[#63b3ed] transition-colors duration-200">
                <Link to="/notice-board">Notice Board</Link>
              </li>
              <li className="hover:text-[#63b3ed] transition-colors duration-200">
                <Link to="/admissions">Admissions</Link>
              </li>
            </ul>
          </div>

          {/* Connect with Us */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold mb-2">Connect with Us</h3>
            <div className="flex gap-3">
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-[#2d3748] text-white hover:bg-[#63b3ed] transition-colors duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-[#2d3748] text-white hover:bg-[#63b3ed] transition-colors duration-300">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-[#2d3748] text-white hover:bg-[#63b3ed] transition-colors duration-300">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-[#2d3748] text-white hover:bg-[#63b3ed] transition-colors duration-300">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <div>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-3 py-1 text-sm border border-[#4a5568] bg-[#2d3748] rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#63b3ed] text-white w-full"
                />
                <button className="bg-[#3182ce] hover:bg-[#2c5282] text-white px-2 py-1 text-sm rounded-r-md transition-colors duration-300">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="text-center text-gray-300 text-xs">
          <p>© {currentYear} DNR Polytechnic. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2">
            <Link to="#" className="hover:text-[#63b3ed] transition-colors duration-200 text-xs">Privacy Policy</Link>
            <Link to="#" className="hover:text-[#63b3ed] transition-colors duration-200 text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
