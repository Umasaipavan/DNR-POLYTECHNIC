
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Home', path: '/' },
  { 
    name: 'About', 
    path: '/about',
    hasDropdown: true
  },
  { 
    name: 'Academics', 
    path: '/academics',
    hasDropdown: true
  },
  { 
    name: 'Admissions', 
    path: '/admissions',
    hasDropdown: true
  },
  { 
    name: 'Career Development Centre', 
    path: '/career-development',
    hasDropdown: true
  },
  { 
    name: 'International', 
    path: '/international',
    hasDropdown: true
  },
  { 
    name: 'Research', 
    path: '/research',
    hasDropdown: true
  },
  { 
    name: 'Campus Life', 
    path: '/campus-life',
    hasDropdown: true
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* College Logo Bar */}
      <div className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <Link to="/" className="flex items-center">
            <img 
              src="/public/lovable-uploads/ad913518-35de-445e-8b3d-9c4498b9297a.png" 
              alt="DNR Polytechnic Logo" 
              className="h-16"
            />
            <div className="ml-4 border-l-2 border-gray-300 pl-4">
              <span className="text-2xl font-bold text-primary block">DNR</span>
              <span className="text-sm text-gray-600">Polytechnic Institute of Technology</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-[#001D4A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14">
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm font-medium hover:bg-blue-800 transition-colors",
                    location.pathname === item.path && "bg-blue-800"
                  )}
                >
                  {item.name}
                  {item.hasDropdown && <ChevronDown className="ml-1 h-4 w-4" />}
                </Link>
              ))}
            </div>

            {/* Mobile Navigation Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none transition-colors duration-200"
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
          <div className="px-2 pt-2 pb-3 space-y-1 bg-[#001D4A]">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "block px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:bg-blue-800",
                  location.pathname === item.path
                    ? "bg-blue-800"
                    : "text-white"
                )}
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center justify-between">
                  {item.name}
                  {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
