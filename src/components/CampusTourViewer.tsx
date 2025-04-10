
import React, { useState } from 'react';
import { Info, MousePointer360, VolumeX, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface Hotspot {
  id: string;
  position: { x: number; y: number };
  title: string;
  content: string;
}

interface Location {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  panoramaUrl: string;
  hotspots: Hotspot[];
  audioGuide: string;
}

interface CampusTourViewerProps {
  location: Location;
  audioEnabled: boolean;
}

const CampusTourViewer: React.FC<CampusTourViewerProps> = ({ location, audioEnabled }) => {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Simulate loading of panorama
  React.useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [location]);

  const toggleHotspot = (id: string) => {
    setActiveHotspot(activeHotspot === id ? null : id);
  };

  return (
    <div className="relative w-full h-full">
      {/* Placeholder for actual 360 viewer - would be replaced with a proper panorama viewer */}
      {isLoading ? (
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mb-4"></div>
            <p className="text-gray-600">Loading panorama...</p>
          </div>
        </div>
      ) : (
        <div 
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url(${location.imageUrl})` }}
        >
          {/* Overlay for panorama effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/10"></div>
          
          {/* Hotspots */}
          {location.hotspots.map((hotspot) => (
            <div 
              key={hotspot.id}
              className="absolute"
              style={{ 
                left: `${hotspot.position.x}%`, 
                top: `${hotspot.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => toggleHotspot(hotspot.id)}
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 ${
                        activeHotspot === hotspot.id 
                          ? 'bg-blue-600 scale-125' 
                          : 'bg-blue-500 hover:scale-110'
                      }`}
                    >
                      <Info className="h-3 w-3 text-white" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <p>{hotspot.title}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              {/* Hotspot info popup */}
              {activeHotspot === hotspot.id && (
                <div className="absolute top-8 left-0 bg-white rounded-lg shadow-lg p-3 w-64 z-10 animate-fade-in">
                  <h4 className="font-semibold mb-1">{hotspot.title}</h4>
                  <p className="text-sm text-gray-600">{hotspot.content}</p>
                </div>
              )}
            </div>
          ))}
          
          {/* Controls */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center">
            <div className="bg-black/30 backdrop-blur-sm rounded-full flex items-center p-1">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 rounded-full">
                <MousePointer360 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 rounded-full">
                {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampusTourViewer;
