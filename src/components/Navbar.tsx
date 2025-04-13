
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import StudentPortal from './StudentPortal';
import GlobalSearch from './GlobalSearch';

// New simplified navigation items
const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  // Handle navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      scrolled 
        ? "bg-white/95 backdrop-blur-md shadow-md" 
        : "bg-white/80 backdrop-blur-sm"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 transition-all duration-300 hover:scale-105">
              <img 
                src="/lovable-uploads/d0fce339-752b-4d67-ab0a-8d6c24463025.png" 
                alt="DNR Polytechnic Logo" 
                className="h-14 w-auto" 
              />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <div className="flex items-center gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    location.pathname === item.path 
                      ? "text-white bg-blue-700 hover:bg-blue-800" 
                      : "text-gray-700 hover:text-white hover:bg-blue-700"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Search & Student Portal Area */}
            <div className="flex items-center ml-4 space-x-2">
              <GlobalSearch />
              <StudentPortal />
            </div>
          </div>

          {/* Mobile Navigation Button */}
          <div className="md:hidden flex items-center">
            <GlobalSearch />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "text-gray-700 hover:text-blue-600 focus:outline-none transition-colors duration-200",
                scrolled ? "text-gray-900" : "text-gray-800"
              )}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu with improved styling */}
      <div
        className={cn(
          "md:hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 invisible"
        )}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-b border-gray-200 shadow-md">
          {navItems.map((item) => (
            <div key={item.name} className="py-1">
              <Link
                to={item.path}
                className={cn(
                  "block px-3 py-2 rounded-md transition-all duration-200 hover:translate-x-1",
                  location.pathname === item.path
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            </div>
          ))}
          <div className="py-2 mt-3 border-t border-gray-100">
            <StudentPortal />
          </div>
        </div>
      </div>
    </nav>
  );
};
