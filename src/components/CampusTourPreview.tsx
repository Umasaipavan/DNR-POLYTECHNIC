
import React, { useState } from 'react';
import { MousePointer, Info, ArrowRight, Play, Video, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const CampusTourPreview = () => {
  const [activeSpot, setActiveSpot] = useState<string | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  
  // Function to toggle hotspots on and off
  const toggleSpot = (id: string) => {
    setActiveSpot(activeSpot === id ? null : id);
  };
  
  // Sample campus video URL
  const campusVideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";
  
  return (
    <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md">
      <div className="relative">
        <div className="aspect-w-16 aspect-h-9">
          {!showVideo ? (
            <div className="bg-cover bg-center w-full h-full relative" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop)' }}>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
              
              {/* Hotspot - Library */}
              <div className="absolute top-[30%] left-[25%]">
                <button
                  onClick={() => toggleSpot('library')}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                    activeSpot === 'library' 
                      ? 'bg-blue-600 scale-125' 
                      : 'bg-blue-500 hover:scale-110'
                  }`}
                >
                  <Info className="h-4 w-4 text-white" />
                </button>
                
                {activeSpot === 'library' && (
                  <div className="absolute top-10 left-0 bg-white rounded-lg shadow-lg p-4 w-64 z-10 animate-fade-in">
                    <h4 className="font-semibold mb-2">Library & Knowledge Center</h4>
                    <p className="text-sm text-gray-600 mb-3">Our modern library houses over 20,000 books and digital resources for students.</p>
                    <Link 
                      to="/campus-tour" 
                      className="inline-flex items-center text-blue-600 text-sm font-medium hover:underline"
                    >
                      Explore in 360° <ArrowRight className="h-3 w-3 ml-1" />
                    </Link>
                  </div>
                )}
              </div>
              
              {/* Hotspot - Computer Lab */}
              <div className="absolute top-[40%] right-[30%]">
                <button
                  onClick={() => toggleSpot('lab')}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                    activeSpot === 'lab' 
                      ? 'bg-blue-600 scale-125' 
                      : 'bg-blue-500 hover:scale-110'
                  }`}
                >
                  <Info className="h-4 w-4 text-white" />
                </button>
                
                {activeSpot === 'lab' && (
                  <div className="absolute top-10 right-0 bg-white rounded-lg shadow-lg p-4 w-64 z-10 animate-fade-in">
                    <h4 className="font-semibold mb-2">Computer Science Labs</h4>
                    <p className="text-sm text-gray-600 mb-3">State-of-the-art facilities with the latest software and hardware for practical learning.</p>
                    <Link 
                      to="/campus-tour" 
                      className="inline-flex items-center text-blue-600 text-sm font-medium hover:underline"
                    >
                      Explore in 360° <ArrowRight className="h-3 w-3 ml-1" />
                    </Link>
                  </div>
                )}
              </div>
              
              {/* Video overlay button */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <button
                  onClick={() => setShowVideo(true)}
                  className="bg-blue-600/90 hover:bg-blue-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg pulse-animation"
                >
                  <Play className="h-8 w-8" />
                </button>
              </div>
              
              {/* Instruction overlay */}
              <div className="absolute inset-0 flex items-start justify-center pt-4 pointer-events-none">
                <div className="bg-black/40 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2 text-white">
                  <MousePointer className="h-5 w-5" />
                  <span className="text-sm font-medium">Click the hotspots to explore</span>
                </div>
              </div>
              
              {/* Badge */}
              <div className="absolute top-4 left-4">
                <Badge className="bg-blue-600 hover:bg-blue-700">360° Interactive Tour</Badge>
              </div>
              
              {/* Controls */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <div className="bg-black/30 backdrop-blur-sm rounded-full px-4 py-2">
                  <Button asChild variant="ghost" className="text-white hover:bg-white/20">
                    <Link to="/campus-tour" className="flex items-center space-x-2">
                      <span>Experience Full 360° Tour</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-full bg-black relative">
              <video 
                src={campusVideoUrl} 
                autoPlay 
                controls
                className="w-full h-full object-contain"
              />
              <button 
                onClick={() => setShowVideo(false)}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 z-10"
                aria-label="Close video"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-4 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Virtual Campus Tour</h3>
            <p className="text-sm text-gray-500">Explore our campus with interactive 360° panoramas and videos</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1"
              onClick={() => setShowVideo(true)}
            >
              <Video className="h-3 w-3" /> Watch Video
            </Button>
            <Button asChild variant="default" size="sm">
              <Link to="/campus-tour">View Full Tour</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampusTourPreview;
