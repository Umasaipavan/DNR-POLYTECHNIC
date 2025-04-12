
import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronRight, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface SearchResult {
  title: string;
  description: string;
  link: string;
  type: 'page' | 'course' | 'faculty' | 'event';
  tags?: string[];
}

// Expanded search data with more items and tags
const searchData: SearchResult[] = [
  {
    title: 'Computer Science Department',
    description: 'Information about our Computer Science courses and faculty',
    link: '/departments',
    type: 'page',
    tags: ['CSE', 'technology', 'programming']
  },
  {
    title: 'Electrical Engineering',
    description: 'Explore our Electrical Engineering program',
    link: '/courses',
    type: 'course',
    tags: ['EEE', 'circuits', 'power systems']
  },
  {
    title: 'Dr. Sharma',
    description: 'Professor of Computer Science',
    link: '/faculty',
    type: 'faculty',
    tags: ['professor', 'computer science', 'AI']
  },
  {
    title: 'Mechanical Engineering Workshop',
    description: 'State-of-the-art facilities for hands-on learning',
    link: '/campus-tour',
    type: 'page',
    tags: ['mechanical', 'workshop', 'facilities']
  },
  {
    title: 'Admissions',
    description: 'Information about the admissions process',
    link: '/admissions',
    type: 'page',
    tags: ['apply', 'enrollment', 'admission process']
  },
  {
    title: 'Student Hostel',
    description: 'On-campus accommodation facilities',
    link: '/hostel',
    type: 'page',
    tags: ['accommodation', 'residence', 'dormitory']
  },
  {
    title: 'Annual Tech Fest',
    description: 'Annual technology festival and competition',
    link: '/activities',
    type: 'event',
    tags: ['festival', 'competition', 'technology']
  },
  {
    title: 'Sports Complex',
    description: 'Facilities for various indoor and outdoor sports',
    link: '/campus-tour',
    type: 'page',
    tags: ['sports', 'fitness', 'recreation']
  },
  {
    title: 'Library',
    description: 'Digital and physical resources for research',
    link: '/facilities',
    type: 'page',
    tags: ['books', 'research', 'study']
  },
  {
    title: 'Civil Engineering',
    description: 'Learn about structural design and urban planning',
    link: '/courses',
    type: 'course',
    tags: ['civil', 'construction', 'structures']
  },
  {
    title: 'Electronics Lab',
    description: 'Modern equipment for electronics experiments',
    link: '/facilities',
    type: 'page',
    tags: ['electronics', 'lab', 'circuits']
  },
  {
    title: 'Robotics Club',
    description: 'Student club for robotics enthusiasts',
    link: '/activities',
    type: 'event',
    tags: ['robotics', 'club', 'technology']
  },
  {
    title: 'Dr. Patel',
    description: 'Professor of Mechanical Engineering',
    link: '/faculty',
    type: 'faculty',
    tags: ['professor', 'mechanical', 'research']
  },
  {
    title: 'Scholarship Programs',
    description: 'Financial aid opportunities for students',
    link: '/admissions',
    type: 'page',
    tags: ['scholarship', 'financial aid', 'funding']
  },
  {
    title: 'Campus Gallery',
    description: 'Photos of our beautiful campus',
    link: '/gallery',
    type: 'page',
    tags: ['photos', 'campus', 'images']
  }
];

const GlobalSearch = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Filter results based on search query and type filter
  useEffect(() => {
    if (query.length > 1) {
      setIsSearching(true);
      
      // Simulate a search delay for realistic behavior
      const timer = setTimeout(() => {
        let filtered = searchData.filter(item =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          (item.tags && item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())))
        );
        
        // Apply type filter if selected
        if (selectedType) {
          filtered = filtered.filter(item => item.type === selectedType);
        }
        
        setResults(filtered);
        setIsSearching(false);
      }, 300);
      
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [query, selectedType]);

  // Handle click outside to close search
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Focus input when search opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      navigate(results[0].link);
      setIsOpen(false);
      setQuery('');
      toast({
        title: "Navigating to result",
        description: `Opening ${results[0].title}`,
      });
    }
  };

  const handleResultClick = (link: string, title: string) => {
    navigate(link);
    setIsOpen(false);
    setQuery('');
    toast({
      title: "Navigating to result",
      description: `Opening ${title}`,
    });
  };

  const toggleSearch = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setQuery('');
      setResults([]);
      setSelectedType(null);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'course':
        return <div className="w-2 h-2 bg-green-500 rounded-full"></div>;
      case 'faculty':
        return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>;
      case 'event':
        return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>;
      default:
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
    }
  };

  return (
    <div className="relative" ref={searchRef}>
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleSearch}
        className="text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-full"
        aria-label="Search"
      >
        <Search className="h-5 w-5" />
      </Button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-start justify-center pt-20 px-4 sm:pt-24 md:pt-32">
          <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden z-50 max-h-[80vh] flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">Search DNR Polytechnic</h3>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search courses, faculty, facilities..."
                    className="pl-10 pr-4 py-3 w-full border-2 focus:border-blue-500"
                    autoComplete="off"
                  />
                </div>
              </form>

              {/* Type filters */}
              <div className="flex gap-2 mt-3 flex-wrap">
                <Badge 
                  variant={selectedType === null ? "default" : "outline"} 
                  className="cursor-pointer"
                  onClick={() => setSelectedType(null)}
                >
                  All
                </Badge>
                <Badge 
                  variant={selectedType === "page" ? "default" : "outline"} 
                  className="cursor-pointer"
                  onClick={() => setSelectedType("page")}
                >
                  Pages
                </Badge>
                <Badge 
                  variant={selectedType === "course" ? "default" : "outline"} 
                  className="cursor-pointer bg-green-100 text-green-800 hover:bg-green-200"
                  onClick={() => setSelectedType("course")}
                >
                  Courses
                </Badge>
                <Badge 
                  variant={selectedType === "faculty" ? "default" : "outline"} 
                  className="cursor-pointer bg-blue-100 text-blue-800 hover:bg-blue-200"
                  onClick={() => setSelectedType("faculty")}
                >
                  Faculty
                </Badge>
                <Badge 
                  variant={selectedType === "event" ? "default" : "outline"} 
                  className="cursor-pointer bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                  onClick={() => setSelectedType("event")}
                >
                  Events
                </Badge>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {isSearching ? (
                <div className="p-8 text-center">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto text-blue-500" />
                  <p className="mt-2 text-gray-500">Searching...</p>
                </div>
              ) : query.length > 1 ? (
                results.length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {results.map((result, index) => (
                      <div
                        key={index}
                        className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => handleResultClick(result.link, result.title)}
                      >
                        <div className="flex items-start">
                          <div className="flex-shrink-0 mt-1 mr-3">
                            {getTypeIcon(result.type)}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-base font-medium text-gray-900">{result.title}</h4>
                            <p className="text-sm text-gray-500 mb-1">{result.description}</p>
                            {result.tags && (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {result.tags.map((tag, i) => (
                                  <span key={i} className="text-xs px-1.5 py-0.5 bg-gray-100 rounded text-gray-600">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400 mt-1 ml-2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-gray-500">No results found for "{query}"</p>
                    <Button className="mt-3" variant="outline">
                      Contact us for assistance
                    </Button>
                  </div>
                )
              ) : (
                <div className="p-8 text-center text-gray-500">
                  <p>Enter at least 2 characters to search</p>
                </div>
              )}
            </div>

            {query.length > 1 && results.length > 0 && (
              <div className="bg-gray-50 px-4 py-3 text-xs text-gray-500 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span>{results.length} result{results.length !== 1 ? 's' : ''} found</span>
                  <span>Press Enter to search or select a result</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
