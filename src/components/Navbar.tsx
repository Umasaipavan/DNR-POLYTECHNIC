
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

// New grouped navigation items with dropdowns
const navItems = [
  { name: 'Home', path: '/' },
  { 
    name: 'About',
    path: '/about',
    dropdown: true,
    items: [
      { name: 'About Us', path: '/about' },
      { name: 'Achievements', path: '/achievements' }
    ]
  },
  { 
    name: 'Academics',
    path: '/academics',
    dropdown: true,
    items: [
      { name: 'Courses', path: '/courses' },
      { name: 'Departments', path: '/departments' },
      { name: 'Academic Calendar', path: '/academic-calendar' }
    ]
  },
  { 
    name: 'Admissions',
    path: '/admissions',
    dropdown: true,
    items: [
      { name: 'Admissions', path: '/admissions' },
      { name: 'Resources', path: '/resources' }
    ]
  },
  { 
    name: 'Campus Life',
    path: '/campus-life',
    dropdown: true,
    items: [
      { name: 'Facilities', path: '/facilities' },
      { name: 'Hostel', path: '/hostel' },
      { name: 'Activities', path: '/activities' },
      { name: 'Gallery', path: '/gallery' }
    ]
  },
  { name: 'Faculty', path: '/faculty' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  return (
    <nav className="fixed top-0 w-full bg-white z-50 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl transition-all duration-300 hover:scale-105">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-primary" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L0 9L12 16L22 10.1667V17.5H24V9L12 2ZM3.99998 13.4946V17.4981C3.99998 17.4981 7.99994 21.5 12 21.5C16 21.5 20 17.4981 20 17.4981V13.4946L12 18.0001L3.99998 13.4946Z" />
              </svg>
              DNR Polytechnic
            </Link>
          </div>
          
          {/* Desktop Navigation - Improved dropdown styling */}
          <div className="hidden md:flex items-center space-x-1">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {navItems.map((item) => (
                  item.dropdown ? (
                    <NavigationMenuItem key={item.name}>
                      <NavigationMenuTrigger className={cn(
                        "text-gray-700 hover:text-primary font-medium",
                        location.pathname === item.path && "text-primary font-semibold"
                      )}>
                        {item.name}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="w-[220px] p-3 bg-white shadow-lg rounded-md">
                          {item.items.map((subItem) => (
                            <Link 
                              key={subItem.name} 
                              to={subItem.path}
                              className={cn(
                                "block py-2 px-3 rounded-md text-sm transition-colors duration-200",
                                location.pathname === subItem.path 
                                  ? "bg-primary/10 text-primary font-medium" 
                                  : "text-gray-700 hover:bg-gray-100 hover:text-primary"
                              )}
                              onClick={() => setIsOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem key={item.name}>
                      <Link
                        to={item.path}
                        className={cn(
                          "flex h-10 items-center px-4 text-gray-700 hover:text-primary font-medium",
                          location.pathname === item.path && "text-primary font-semibold"
                        )}
                      >
                        {item.name}
                      </Link>
                    </NavigationMenuItem>
                  )
                ))}
                <NavigationMenuItem>
                  <Link 
                    to="/student-portal" 
                    className="bg-blue-500 text-white hover:bg-blue-600 px-4 py-2 rounded-md flex items-center gap-1 font-medium transition-colors duration-200"
                  >
                    Student Portal <span>→</span>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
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
              {item.dropdown ? (
                <div className="space-y-1">
                  <div className="font-medium px-3 py-2 text-gray-900">{item.name}</div>
                  <div className="pl-4 space-y-1 bg-gray-50 rounded-md py-2">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.path}
                        className={cn(
                          "block px-3 py-2 rounded-md text-sm transition-colors",
                          location.pathname === subItem.path
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-gray-700 hover:text-primary hover:bg-gray-100"
                        )}
                        onClick={() => setIsOpen(false)}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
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
              )}
            </div>
          ))}
          <Link
            to="/student-portal"
            className="block px-3 py-2 mt-2 bg-blue-500 text-white rounded-md text-center font-medium"
            onClick={() => setIsOpen(false)}
          >
            Student Portal →
          </Link>
        </div>
      </div>
    </nav>
  );
}
