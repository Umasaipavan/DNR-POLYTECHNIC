
import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface SearchResult {
  title: string;
  description: string;
  link: string;
  type: 'page' | 'course' | 'faculty' | 'event';
}

const searchData: SearchResult[] = [
  {
    title: 'Computer Science Department',
    description: 'Information about our Computer Science courses and faculty',
    link: '/departments',
    type: 'page',
  },
  {
    title: 'Electrical Engineering',
    description: 'Explore our Electrical Engineering program',
    link: '/courses',
    type: 'course',
  },
  {
    title: 'Dr. Sharma',
    description: 'Professor of Computer Science',
    link: '/faculty',
    type: 'faculty',
  },
  {
    title: 'Mechanical Engineering Workshop',
    description: 'State-of-the-art facilities for hands-on learning',
    link: '/campus-tour',
    type: 'page',
  },
  {
    title: 'Admissions',
    description: 'Information about the admissions process',
    link: '/admissions',
    type: 'page',
  },
  {
    title: 'Student Hostel',
    description: 'On-campus accommodation facilities',
    link: '/hostel',
    type: 'page',
  },
  {
    title: 'Annual Tech Fest',
    description: 'Annual technology festival and competition',
    link: '/activities',
    type: 'event',
  },
  {
    title: 'Sports Complex',
    description: 'Facilities for various indoor and outdoor sports',
    link: '/campus-tour',
    type: 'page',
  },
  {
    title: 'Library',
    description: 'Digital and physical resources for research',
    link: '/facilities',
    type: 'page',
  },
];

const GlobalSearch = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Filter results based on search query
  useEffect(() => {
    if (query.length > 1) {
      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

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
    }
  };

  const handleResultClick = (link: string) => {
    navigate(link);
    setIsOpen(false);
    setQuery('');
  };

  const toggleSearch = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setQuery('');
      setResults([]);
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
      >
        <Search className="h-5 w-5" />
      </Button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-screen max-w-md bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Search</h3>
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
                  className="pl-10 pr-4 py-2 w-full"
                />
              </div>
            </form>
          </div>

          {query.length > 1 && (
            <div className="max-h-80 overflow-y-auto p-2">
              {results.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {results.map((result, index) => (
                    <div
                      key={index}
                      className="p-3 hover:bg-gray-50 rounded-md cursor-pointer flex items-start"
                      onClick={() => handleResultClick(result.link)}
                    >
                      <div className="flex-shrink-0 mt-1 mr-3">
                        {getTypeIcon(result.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">{result.title}</h4>
                        <p className="text-xs text-gray-500">{result.description}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400 mt-1 ml-2" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center">
                  <p className="text-sm text-gray-500">No results found for "{query}"</p>
                </div>
              )}
            </div>
          )}

          {query.length > 0 && results.length > 0 && (
            <div className="bg-gray-50 px-4 py-3 text-xs text-gray-500 border-t border-gray-100">
              <span>Press Enter to search or select a result</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
