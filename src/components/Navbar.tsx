
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, Bell, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import StudentPortal from './StudentPortal';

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
      { name: 'Gallery', path: '/gallery' },
      { name: 'Campus Tour', path: '/campus-tour' }
    ]
  },
  { name: 'Faculty', path: '/faculty' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);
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

  const toggleDropdown = (dropdownName: string) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };
  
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
                item.dropdown ? (
                  <div key={item.name} className="relative group">
                    <button 
                      onClick={() => toggleDropdown(item.name)}
                      className={cn(
                        "flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                        location.pathname === item.path 
                          ? "text-white bg-blue-700 hover:bg-blue-800" 
                          : "text-gray-700 hover:text-white hover:bg-blue-700"
                      )}
                    >
                      {item.name}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                    <div className="absolute left-0 mt-1 w-48 origin-top-left z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm invisible group-hover:visible transition-all opacity-0 group-hover:opacity-100 duration-200">
                      <ul className="py-2 text-sm text-gray-700">
                        {item.items.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              to={subItem.path}
                              className={cn(
                                "block px-4 py-2 hover:bg-gray-100",
                                location.pathname === subItem.path && "bg-gray-100 font-medium"
                              )}
                              onClick={() => setIsOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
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
                )
              ))}
            </div>

            {/* Search & Notification Area */}
            <div className="flex items-center ml-4 space-x-2">
              {showSearch ? (
                <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                  <Input 
                    type="text" 
                    placeholder="Search..." 
                    className="border-none bg-transparent text-sm w-40 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  <Button variant="ghost" size="icon" onClick={() => setShowSearch(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" size="icon" onClick={() => setShowSearch(true)}>
                  <Search className="h-5 w-5" />
                </Button>
              )}
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <div className="flex justify-between items-center px-4 py-2 border-b">
                    <span className="font-semibold">Notifications</span>
                    <Button variant="ghost" size="sm" className="text-xs">Mark all as read</Button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    <DropdownMenuItem className="p-3 cursor-default">
                      <div className="flex flex-col gap-1">
                        <div className="font-medium">New Admission Guidelines Released</div>
                        <div className="text-xs text-gray-500">2 hours ago</div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-3 cursor-default">
                      <div className="flex flex-col gap-1">
                        <div className="font-medium">Campus Tour Schedule Updated</div>
                        <div className="text-xs text-gray-500">Yesterday</div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-3 cursor-default">
                      <div className="flex flex-col gap-1">
                        <div className="font-medium">Academic Calendar 2025-26 Published</div>
                        <div className="text-xs text-gray-500">3 days ago</div>
                      </div>
                    </DropdownMenuItem>
                  </div>
                  <div className="p-2 border-t text-center">
                    <Button variant="ghost" size="sm" asChild className="w-full">
                      <Link to="/notice-board">View All Notifications</Link>
                    </Button>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <StudentPortal />
            </div>
          </div>

          {/* Mobile Navigation Button */}
          <div className="md:hidden flex items-center">
            <Button variant="ghost" size="icon" className="mr-2">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative mr-2">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
            </Button>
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
              {item.dropdown ? (
                <div className="space-y-1">
                  <button 
                    onClick={() => toggleDropdown(item.name)}
                    className="flex items-center justify-between w-full px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  >
                    {item.name}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  
                  <div className={cn(
                    "pl-4 space-y-1 bg-gray-50 rounded-md py-2 transition-all duration-200",
                    activeDropdown === item.name ? "block" : "hidden"
                  )}>
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.path}
                        className={cn(
                          "block px-3 py-2 rounded-md text-sm transition-colors",
                          location.pathname === subItem.path
                            ? "bg-blue-100 text-blue-700 font-medium"
                            : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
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
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          <div className="py-2 mt-3 border-t border-gray-100">
            <StudentPortal />
          </div>
        </div>
      </div>
    </nav>
  );
}
