
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <>
      {/* Wave Shape */}
      <div className="footer-wave">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
      
      <footer className="text-white pt-12 pb-6 relative backdrop-blur-md bg-gradient-to-t from-slate-900/80 to-slate-900/30">
        {/* 3D Animation Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <iframe 
            src='https://my.spline.design/lostorbinthemountains-da6512a481efa49e20e7aeec9b653edd/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            title="3D Background"
            className="w-full h-full scale-125 opacity-15"
            style={{ pointerEvents: 'none' }}
          ></iframe>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Smaller Hero Section with Slogan */}
          <div className="text-center mb-10 animate-fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Transforming life through excellence<br />
              in education and research.
            </h2>
            <Button asChild size="lg" className="bg-[#3182ce] hover:bg-[#2c5282] text-white rounded-md">
              <Link to="/admissions" className="inline-flex items-center">
                Admissions
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </Link>
            </Button>
          </div>
        
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* College Info */}
            <div className="space-y-3 animate-fade-in" style={{ animationDelay: '100ms' }}>
              <h3 className="text-lg font-bold mb-2">DNR Polytechnic</h3>
              <p className="text-gray-300 text-sm">Providing quality technical education since 1985</p>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <MapPin className="h-4 w-4 text-[#63b3ed]" />
                <span>123 Education Street, Engineering District, 500001</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Phone className="h-4 w-4 text-[#63b3ed]" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Mail className="h-4 w-4 text-[#63b3ed]" />
                <span>info@dnrpoly.edu</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-3 animate-fade-in" style={{ animationDelay: '200ms' }}>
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
                <li className="hover:text-[#63b3ed] transition-colors duration-200">
                  <Link to="/academic-calendar">Academic Calendar</Link>
                </li>
              </ul>
            </div>

            {/* Student Resources */}
            <div className="space-y-3 animate-fade-in" style={{ animationDelay: '300ms' }}>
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
                <li className="hover:text-[#63b3ed] transition-colors duration-200">
                  <Link to="/parent-portal">Parent Portal</Link>
                </li>
              </ul>
            </div>

            {/* Connect with Us */}
            <div className="space-y-3 animate-fade-in" style={{ animationDelay: '400ms' }}>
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
              <div className="mt-4">
                <h4 className="text-xs font-semibold mb-2">Subscribe to Newsletter</h4>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="px-3 py-1 text-sm border border-[#4a5568] bg-[#2d3748] rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#63b3ed] text-white w-full"
                  />
                  <button className="bg-[#3182ce] hover:bg-[#2c5282] text-white px-3 py-1 rounded-r-md transition-colors duration-300 text-sm">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center text-gray-300 text-xs">
            <p>© {currentYear} DNR Polytechnic. All rights reserved.</p>
            <div className="flex justify-center gap-4 mt-2">
              <Link to="#" className="hover:text-[#63b3ed] transition-colors duration-200 text-xs">Privacy Policy</Link>
              <Link to="#" className="hover:text-[#63b3ed] transition-colors duration-200 text-xs">Terms of Service</Link>
              <Link to="#" className="hover:text-[#63b3ed] transition-colors duration-200 text-xs">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
