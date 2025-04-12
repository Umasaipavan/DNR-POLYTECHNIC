
import React, { useState, useEffect, useRef } from 'react';
import { Info, MousePointer, VolumeX, Volume2, Compass, ZoomIn, ZoomOut, Play, RotateCcw, Video, Move, Maximize, Minimize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Slider } from '@/components/ui/slider';

interface Hotspot {
  id: string;
  position: { x: number; y: number };
  title: string;
  content: string;
  hasImage?: boolean;
  hasVideo?: boolean;
  videoUrl?: string;
}

interface Location {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  panoramaUrl: string;
  hotspots: Hotspot[];
  audioGuide: string;
  videoUrl?: string;
}

interface CampusTourViewerProps {
  location: Location;
  audioEnabled: boolean;
}

const CampusTourViewer: React.FC<CampusTourViewerProps> = ({ location, audioEnabled }) => {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [verticalOffset, setVerticalOffset] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [compassDirection, setCompassDirection] = useState("N");
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [showVideoDialog, setShowVideoDialog] = useState(false);
  const [showLocationVideo, setShowLocationVideo] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const autoRotateIntervalRef = useRef<number | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  // Default sample video URLs
  const sampleVideos = [
    "https://storage.googleapis.com/webfundamentals-assets/videos/chrome.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  ];

  // College campus video samples
  const campusVideoSamples = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
  ];
  
  // Simulate loading of panorama
  useEffect(() => {
    setIsLoading(true);
    setActiveHotspot(null);
    setRotation(0);
    setVerticalOffset(0);
    setZoomLevel(1);
    setIsAutoRotating(false);
    setShowLocationVideo(false);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (audioEnabled) {
        // Simulate start of audio guide
        toast({
          title: "Audio Guide Started",
          description: `Now playing audio guide for ${location.name}`,
          variant: "default",
        });
        
        // Play audio if available
        if (audioRef.current) {
          audioRef.current.play().catch(err => {
            console.log("Audio autoplay prevented:", err);
          });
        }
      }
    }, 1500);
    
    return () => {
      clearTimeout(timer);
      if (autoRotateIntervalRef.current) {
        clearInterval(autoRotateIntervalRef.current);
        autoRotateIntervalRef.current = null;
      }
      // Stop audio when changing locations
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, [location, audioEnabled, toast]);

  // Update compass direction based on rotation
  useEffect(() => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const index = Math.round(((rotation % 360) / 45) % 8);
    setCompassDirection(directions[index < 0 ? index + 8 : index]);
  }, [rotation]);

  // Handle auto-rotation
  useEffect(() => {
    if (isAutoRotating && !isDragging) {
      autoRotateIntervalRef.current = window.setInterval(() => {
        setRotation(prev => prev + 0.5);
      }, 30);
    } else if (autoRotateIntervalRef.current) {
      clearInterval(autoRotateIntervalRef.current);
      autoRotateIntervalRef.current = null;
    }
    
    return () => {
      if (autoRotateIntervalRef.current) {
        clearInterval(autoRotateIntervalRef.current);
        autoRotateIntervalRef.current = null;
      }
    };
  }, [isAutoRotating, isDragging]);

  // Toggle fullscreen mode
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      viewerRef.current?.requestFullscreen().catch(err => {
        toast({
          title: "Fullscreen Error",
          description: `Error attempting to enable fullscreen mode: ${err.message}`,
          variant: "destructive",
        });
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  // Listen for fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleHotspot = (id: string) => {
    setActiveHotspot(activeHotspot === id ? null : id);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isLoading && !showLocationVideo) {
      setIsDragging(true);
      setStartX(e.clientX);
      setStartY(e.clientY);
      if (isAutoRotating) {
        setIsAutoRotating(false);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const horizontalDifference = e.clientX - startX;
      const verticalDifference = e.clientY - startY;
      
      setRotation(prev => prev + horizontalDifference / 5);
      
      // Limit vertical panning to prevent going too far up or down
      const newVerticalOffset = Math.max(
        -50, 
        Math.min(50, verticalOffset + verticalDifference / 10)
      );
      setVerticalOffset(newVerticalOffset);
      
      setStartX(e.clientX);
      setStartY(e.clientY);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.6));
  };
  
  const handleZoomChange = (value: number[]) => {
    setZoomLevel(value[0]);
  };
  
  const toggleAutoRotate = () => {
    setIsAutoRotating(!isAutoRotating);
  };
  
  const resetView = () => {
    setRotation(0);
    setVerticalOffset(0);
    setZoomLevel(1);
    setIsAutoRotating(false);
  };

  const getCursorStyle = () => {
    return isDragging ? 'cursor-grabbing' : 'cursor-grab';
  };
  
  const playVideo = (hotspotId: string) => {
    const hotspot = location.hotspots.find(h => h.id === hotspotId);
    if (hotspot && hotspot.hasVideo) {
      // Use provided video URL or fallback to a sample video
      const videoIndex = parseInt(hotspotId.replace(/\D/g, '')) % sampleVideos.length;
      const videoUrl = hotspot.videoUrl || sampleVideos[videoIndex];
      setCurrentVideo(videoUrl);
      setShowVideoDialog(true);
    }
  };

  const playLocationVideo = () => {
    const videoIndex = location.id % campusVideoSamples.length;
    const videoUrl = location.videoUrl || campusVideoSamples[videoIndex];
    setCurrentVideo(videoUrl);
    setShowLocationVideo(true);
  };

  return (
    <div className="relative w-full h-full" ref={viewerRef}>
      {/* Hidden audio element for the tour guide */}
      {audioEnabled && (
        <audio
          ref={audioRef}
          src={`https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-0.mp3`}
          preload="auto"
          loop
          className="hidden"
        />
      )}
      
      {/* Placeholder for actual 360 viewer - would be replaced with a proper panorama viewer */}
      {isLoading ? (
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mb-4"></div>
            <p className="text-gray-600">Loading panorama...</p>
          </div>
        </div>
      ) : showLocationVideo ? (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <div className="relative w-full h-full">
            <video 
              src={currentVideo || ""}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
            <button 
              onClick={() => setShowLocationVideo(false)}
              className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 z-10"
            >
              Close Video
            </button>
          </div>
        </div>
      ) : (
        <div 
          className={`absolute inset-0 bg-center bg-cover transition-transform ${getCursorStyle()}`}
          style={{ 
            backgroundImage: `url(${location.imageUrl})`,
            transform: `translateX(${-rotation}px) translateY(${verticalOffset}px) scale(${zoomLevel})`,
            transformOrigin: 'center center'
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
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
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        activeHotspot === hotspot.id 
                          ? 'bg-blue-600 scale-125 shadow-lg pulse-animation' 
                          : 'bg-blue-500 hover:scale-110 hover:bg-blue-600'
                      }`}
                    >
                      <Info className="h-4 w-4 text-white" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <p>{hotspot.title}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              {/* Hotspot info popup with enhanced content */}
              {activeHotspot === hotspot.id && (
                <div className="absolute top-10 left-0 bg-white rounded-lg shadow-lg p-4 w-72 z-10 animate-in fade-in slide-in-from-top-5 duration-200">
                  <h4 className="font-semibold mb-2 text-primary">{hotspot.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{hotspot.content}</p>
                  
                  {/* Show image if available */}
                  {hotspot.hasImage && (
                    <div className="mb-3 rounded-md overflow-hidden">
                      <img 
                        src={`https://images.unsplash.com/photo-${1500000000000 + parseInt(hotspot.id.replace(/\D/g, ''))}?q=80&w=400&auto=format&fit=crop`} 
                        alt={hotspot.title} 
                        className="w-full h-32 object-cover"
                      />
                    </div>
                  )}
                  
                  {/* Show video option if available */}
                  {hotspot.hasVideo && (
                    <div className="mb-3">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => playVideo(hotspot.id)}
                      >
                        <Video className="h-3 w-3 mr-2" /> Watch Video Tour
                      </Button>
                    </div>
                  )}
                  
                  <div className="flex justify-end">
                    <Button variant="ghost" size="sm" onClick={() => setActiveHotspot(null)}>
                      Close
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {/* Video Button Overlay */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <Button 
              onClick={playLocationVideo}
              className="bg-blue-600/80 hover:bg-blue-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg"
            >
              <Play className="h-8 w-8" />
            </Button>
          </div>
          
          {/* Controls and UI overlays */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center">
            <div className="bg-black/30 backdrop-blur-sm rounded-full flex items-center p-1 shadow-lg">
              <Button 
                variant="ghost" 
                size="icon" 
                className={`text-white hover:bg-white/20 rounded-full ${isAutoRotating ? 'bg-white/20' : ''}`} 
                onClick={toggleAutoRotate}
                title={isAutoRotating ? "Stop auto-rotation" : "Start auto-rotation"}
              >
                <RotateCcw className={`h-4 w-4 ${isAutoRotating ? 'animate-spin' : ''}`} />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20 rounded-full" 
                title="Drag to rotate and pan"
              >
                <Move className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20 rounded-full"
                onClick={handleZoomIn}
                title="Zoom in"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20 rounded-full"
                onClick={handleZoomOut}
                title="Zoom out"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20 rounded-full"
                onClick={() => {
                  if (audioRef.current) {
                    if (audioRef.current.paused) {
                      audioRef.current.play().catch(err => console.log("Audio play prevented:", err));
                    } else {
                      audioRef.current.pause();
                    }
                  }
                  toast({
                    title: audioEnabled ? "Audio Guide Paused" : "Audio Guide Started",
                  });
                }}
                title={audioEnabled ? "Mute audio guide" : "Play audio guide"}
              >
                {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20 rounded-full"
                onClick={resetView}
                title="Reset view"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20 rounded-full"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          {/* Zoom Slider */}
          <div className="absolute left-4 bottom-20 bg-black/30 backdrop-blur-sm rounded-lg py-2 px-3 z-10">
            <div className="flex items-center gap-2">
              <ZoomOut className="h-3 w-3 text-white" />
              <Slider
                defaultValue={[1]}
                min={0.6}
                max={3}
                step={0.1}
                value={[zoomLevel]}
                onValueChange={handleZoomChange}
                className="w-24 mx-2"
              />
              <ZoomIn className="h-3 w-3 text-white" />
            </div>
            <div className="text-center text-white text-xs mt-1">
              {Math.round(zoomLevel * 100)}%
            </div>
          </div>
          
          {/* Compass indicator */}
          <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm rounded-full h-12 w-12 flex items-center justify-center text-white">
            <div className="relative">
              <Compass className="h-6 w-6" />
              <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs font-bold">
                {compassDirection}
              </span>
            </div>
          </div>
          
          {/* Location name overlay */}
          <div className="absolute top-4 left-4 bg-black/30 backdrop-blur-sm rounded-lg px-3 py-1 text-white text-sm font-medium">
            {location.name}
          </div>
          
          {/* Play video button */}
          <Button 
            variant="outline" 
            className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/30 text-white border-white/50 hover:bg-black/50"
            onClick={playLocationVideo}
          >
            <Video className="h-4 w-4 mr-2" /> Watch Campus Video
          </Button>
        </div>
      )}
      
      {/* Video Dialog */}
      <Dialog open={showVideoDialog} onOpenChange={setShowVideoDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Video Tour</DialogTitle>
            <DialogDescription>
              Explore our campus facilities through this video tour
            </DialogDescription>
          </DialogHeader>
          <div className="aspect-video w-full rounded-md overflow-hidden bg-black">
            {currentVideo && (
              <video
                src={currentVideo}
                controls
                autoPlay
                className="w-full h-full"
                onError={(e) => {
                  console.error("Video error:", e);
                  toast({
                    title: "Video Error",
                    description: "Unable to play this video. Please try another location.",
                    variant: "destructive",
                  });
                }}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CampusTourViewer;
