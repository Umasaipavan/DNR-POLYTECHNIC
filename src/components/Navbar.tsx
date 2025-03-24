
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Courses', path: '/courses' },
  { name: 'Departments', path: '/departments' },
  { name: 'Faculty', path: '/faculty' },
  { name: 'Academic Calendar', path: '/academic-calendar' }, // New item
  { name: 'Gallery', path: '/gallery' },
  { name: 'Notice Board', path: '/notice-board' },
  { name: 'Campus Tour', path: '/campus-tour' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Achievements', path: '/achievements' },
  { name: 'Resources', path: '/resources' },
  { name: 'Faculty Recruitment', path: '/faculty-recruitment' },
  { name: 'Parent Portal', path: '/parent-portal' },
  { name: 'Social Media', path: '/social-media' },
  { name: 'Newsletter', path: '/newsletter' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-primary font-bold text-xl transition-all duration-300 hover:scale-105">
              DNR Polytechnic
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "text-gray-700 hover:text-primary transition-colors duration-200 hover:scale-105",
                  location.pathname === item.path && "text-primary font-medium"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Navigation Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none transition-colors duration-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={cn(
          "md:hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 invisible"
        )}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-b border-gray-200">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "block px-3 py-2 rounded-md transition-all duration-200 hover:translate-x-1",
                location.pathname === item.path
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-700 hover:text-primary hover:bg-gray-50"
              )}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
