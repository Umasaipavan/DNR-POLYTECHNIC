
import { Camera, Map, Image as ImageIcon, Info, Headphones, MousePointer, ChevronRight, Compass, View, BookOpen, Video, ZoomIn, ZoomOut, Move } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CampusTourViewer from '@/components/CampusTourViewer';
import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Badge } from '@/components/ui/badge';

// Update the location data with sample video URLs
const campusLocations = [
  {
    id: 1,
    name: "Main Academic Building",
    description: "The central hub for classrooms, administrative offices, and faculty rooms.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-academic-building.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    hotspots: [
      { 
        id: "info-1", 
        position: { x: 10, y: 20 }, 
        title: "Reception Area", 
        content: "Our welcoming reception desk assists students, parents, and visitors with inquiries and directions.", 
        hasImage: true 
      },
      { 
        id: "info-2", 
        position: { x: 40, y: 50 }, 
        title: "Main Hallway", 
        content: "The central corridor connecting various departments and facilities, featuring displays of student achievements.", 
        hasImage: true, 
        hasVideo: true,
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
      },
      { 
        id: "info-3", 
        position: { x: 70, y: 30 }, 
        title: "Administrative Office", 
        content: "Where students can handle admission procedures, fee payments, and obtain official documents.", 
        hasVideo: true 
      }
    ],
    audioGuide: "audio-academic-building.mp3",
    icon: ImageIcon,
    features: ["Wi-Fi Coverage", "Digital Notice Boards", "Elevator Access"]
  },
  {
    id: 2,
    name: "Computer Science Labs",
    description: "State-of-the-art computer labs equipped with the latest hardware and software for practical training.",
    imageUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-cs-labs.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    hotspots: [
      { 
        id: "info-4", 
        position: { x: 30, y: 40 }, 
        title: "Programming Lab", 
        content: "Equipped with high-performance computers for coding and software development projects.", 
        hasImage: true 
      },
      { 
        id: "info-5", 
        position: { x: 60, y: 30 }, 
        title: "Hardware Lab", 
        content: "Dedicated space for computer hardware assembly, networking, and troubleshooting exercises.", 
        hasImage: true, 
        hasVideo: true,
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
      },
      { 
        id: "info-6", 
        position: { x: 20, y: 70 }, 
        title: "Research Corner", 
        content: "A quiet area where students can work on advanced research projects and collaborate with faculty.", 
        hasVideo: true 
      }
    ],
    audioGuide: "audio-cs-lab.mp3",
    icon: Camera,
    features: ["High-speed Internet", "Latest Software Tools", "3D Printing Facility"]
  },
  {
    id: 3,
    name: "Mechanical Engineering Workshop",
    description: "Comprehensive workshop with modern machinery for hands-on mechanical engineering training.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-mech-workshop.jpg",
    hotspots: [
      { 
        id: "info-7", 
        position: { x: 20, y: 60 }, 
        title: "Machine Shop", 
        content: "Features various machine tools for metal work and fabrication, including lathes and milling machines.", 
        hasImage: true 
      },
      { 
        id: "info-8", 
        position: { x: 50, y: 20 }, 
        title: "CAD/CAM Lab", 
        content: "Computer-aided design and manufacturing laboratory with industry-standard software and equipment.", 
        hasImage: true, 
        hasVideo: true,
        videoUrl: "https://storage.googleapis.com/webfundamentals-assets/videos/chrome.mp4" 
      },
      { 
        id: "info-9", 
        position: { x: 80, y: 40 }, 
        title: "Material Testing Area", 
        content: "Where students conduct experiments to test the strength and properties of various materials.", 
        hasVideo: true 
      }
    ],
    audioGuide: "audio-mech-workshop.mp3",
    icon: Camera,
    features: ["CNC Machines", "Hydraulic Systems", "Safety Equipment"]
  },
  {
    id: 4,
    name: "Electronics Labs",
    description: "Fully-equipped electronics laboratories for circuit design, simulation, and testing.",
    imageUrl: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-electronics-lab.jpg",
    hotspots: [
      { 
        id: "info-10", 
        position: { x: 40, y: 30 }, 
        title: "Circuit Design Area", 
        content: "Workstations for designing and testing electronic circuits.", 
        hasImage: true,
        hasVideo: true
      },
      { 
        id: "info-11", 
        position: { x: 70, y: 50 }, 
        title: "Microcontroller Lab", 
        content: "Specialized lab for programming and testing microcontrollers.", 
        hasImage: true 
      }
    ],
    audioGuide: "audio-electronics-lab.mp3",
    icon: Camera,
    features: ["Oscilloscopes", "Breadboard Stations", "Embedded Systems"]
  },
  {
    id: 5,
    name: "Library & Knowledge Center",
    description: "Spacious library with thousands of books, digital resources, and study areas.",
    imageUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-library.jpg",
    hotspots: [
      { 
        id: "info-12", 
        position: { x: 20, y: 40 }, 
        title: "Reading Area", 
        content: "Quiet space for individual study and reading.", 
        hasImage: true 
      },
      { 
        id: "info-13", 
        position: { x: 50, y: 60 }, 
        title: "Digital Resources Section", 
        content: "Computers for accessing online journals and e-books.", 
        hasImage: true,
        hasVideo: true
      }
    ],
    audioGuide: "audio-library.mp3",
    icon: Camera,
    features: ["Digital Catalog", "Reading Rooms", "Research Journals"]
  },
  {
    id: 6,
    name: "Student Hostel",
    description: "Modern hostel facilities with comfortable accommodations, dining hall, and recreation areas.",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-hostel.jpg",
    hotspots: [
      { 
        id: "info-14", 
        position: { x: 30, y: 30 }, 
        title: "Student Room", 
        content: "Well-furnished rooms with essential amenities for comfortable stay.", 
        hasImage: true,
        hasVideo: true
      },
      { 
        id: "info-15", 
        position: { x: 60, y: 40 }, 
        title: "Common Room", 
        content: "Recreational space with indoor games and television.", 
        hasImage: true 
      }
    ],
    audioGuide: "audio-hostel.mp3",
    icon: Camera,
    features: ["Wi-Fi Coverage", "Security System", "Cafeteria Access"]
  },
  {
    id: 7,
    name: "Sports Complex",
    description: "Comprehensive sports facilities including cricket field, basketball court, and indoor games.",
    imageUrl: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-sports.jpg",
    hotspots: [
      { 
        id: "info-16", 
        position: { x: 40, y: 20 }, 
        title: "Indoor Stadium", 
        content: "Multipurpose indoor court for badminton, basketball, and other sports.", 
        hasImage: true 
      },
      { 
        id: "info-17", 
        position: { x: 70, y: 60 }, 
        title: "Fitness Center", 
        content: "Modern gym equipment for physical fitness.", 
        hasImage: true,
        hasVideo: true
      }
    ],
    audioGuide: "audio-sports.mp3",
    icon: Camera,
    features: ["Indoor Courts", "Outdoor Fields", "Fitness Equipment"]
  },
  {
    id: 8,
    name: "Cafeteria",
    description: "Spacious cafeteria serving nutritious and affordable meals throughout the day.",
    imageUrl: "https://images.unsplash.com/photo-1606788075819-9574a6edfab3?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-cafeteria.jpg",
    hotspots: [
      { 
        id: "info-18", 
        position: { x: 30, y: 50 }, 
        title: "Dining Area", 
        content: "Spacious seating arrangements for students and staff.", 
        hasImage: true,
        hasVideo: true
      },
      { 
        id: "info-19", 
        position: { x: 60, y: 40 }, 
        title: "Food Counter", 
        content: "Serves a variety of nutritious meals and snacks.", 
        hasImage: true 
      }
    ],
    audioGuide: "audio-cafeteria.mp3",
    icon: Camera,
    features: ["Multiple Cuisines", "Outdoor Seating", "Snack Stations"]
  }
];

const tourHighlights = [
  {
    title: "Interactive 360° Views",
    description: "Experience our campus from every angle with zoom and pan controls",
    icon: Compass
  },
  {
    title: "High-Quality Videos",
    description: "Watch HD videos of our campus facilities and events",
    icon: Video
  },
  {
    title: "Audio Guides",
    description: "Listen to narrated descriptions as you explore",
    icon: Headphones
  },
  {
    title: "Information Hotspots",
    description: "Click on interactive points for detailed information",
    icon: Info
  }
];

const zoomDragFeatures = [
  {
    title: "Zoom Controls",
    description: "Zoom in and out to see details or get an overview",
    icon: ZoomIn
  },
  {
    title: "Pan & Drag",
    description: "Click and drag to look around in any direction",
    icon: Move
  },
  {
    title: "Hotspots",
    description: "Interactive points of interest with detailed information",
    icon: Info
  },
  {
    title: "Video Tours",
    description: "Watch video walkthroughs of campus locations",
    icon: Video
  }
];

const CampusTour = () => {
  const [selectedLocation, setSelectedLocation] = useState(campusLocations[0]);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [tourMode, setTourMode] = useState<'self' | 'guided'>('self');
  const [currentGuideStep, setCurrentGuideStep] = useState(0);
  const { toast } = useToast();
  
  useEffect(() => {
    if (tourMode === 'guided' && audioEnabled) {
      const interval = setInterval(() => {
        if (currentGuideStep < campusLocations.length - 1) {
          setCurrentGuideStep(prev => prev + 1);
          setSelectedLocation(campusLocations[currentGuideStep + 1]);
          toast({
            title: "Tour Guide",
            description: `Now visiting: ${campusLocations[currentGuideStep + 1].name}`,
          });
        } else {
          setTourMode('self');
          setCurrentGuideStep(0);
          toast({
            title: "Tour Complete",
            description: "Guided tour has finished. You can now explore at your own pace.",
          });
        }
      }, 60000);
      
      return () => clearInterval(interval);
    }
  }, [tourMode, audioEnabled, currentGuideStep, toast]);
  
  const startGuidedTour = () => {
    setTourMode('guided');
    setCurrentGuideStep(0);
    setSelectedLocation(campusLocations[0]);
    setAudioEnabled(true);
    toast({
      title: "Guided Tour Started",
      description: "Follow along as our virtual guide shows you around campus.",
    });
  };
  
  return (
    <div className="min-h-screen bg-gray-50 page-transition-wrapper">
      <Navbar />
      <div className="page-content">
        <PageHeader 
          title="Interactive Campus Tour" 
          description="Explore our state-of-the-art facilities and vibrant campus life in 360°"
          image="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
        />
        
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          {/* Tour highlights */}
          <div className="mb-12 grid grid-cols-1 md:grid-cols-4 gap-6">
            {tourHighlights.map((highlight, index) => (
              <Card key={index} className="bg-white hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                      <highlight.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">{highlight.title}</h3>
                    <p className="text-sm text-gray-600">{highlight.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* NEW: Zoom & Drag features section */}
          <div className="mb-12 bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h2 className="text-xl font-bold text-blue-800 mb-6 text-center">Enhanced Zoom & Drag Controls</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {zoomDragFeatures.map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-blue-200 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-blue-700" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-blue-700">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        
          <div className="bg-white p-6 rounded-lg shadow-sm mb-12 animate-fade-in-up">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="w-full md:w-1/4">
                <h3 className="text-xl font-bold text-primary mb-4 flex items-center">
                  <Map className="h-5 w-5 mr-2" />
                  Tour Locations
                </h3>
                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                  {campusLocations.map((location) => (
                    <Button
                      key={location.id}
                      variant={selectedLocation.id === location.id ? "default" : "outline"}
                      className={`w-full justify-start text-left h-auto py-3 mb-2 transition-all ${
                        selectedLocation.id === location.id ? 'shadow-md' : ''
                      }`}
                      onClick={() => {
                        setSelectedLocation(location);
                        if (tourMode === 'guided') {
                          setTourMode('self');
                          toast({
                            title: "Tour Mode Changed",
                            description: "Switched to self-guided exploration.",
                          });
                        }
                      }}
                    >
                      <location.icon className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="truncate">{location.name}</span>
                      {selectedLocation.id === location.id && <ChevronRight className="h-4 w-4 ml-auto" />}
                    </Button>
                  ))}
                </div>
                
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-primary mb-4 flex items-center">
                    <Headphones className="h-5 w-5 mr-2" />
                    Tour Options
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant={audioEnabled ? "default" : "outline"}
                        className="w-full"
                        onClick={() => setAudioEnabled(!audioEnabled)}
                      >
                        {audioEnabled ? "Audio Guide On" : "Audio Guide Off"}
                      </Button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant={tourMode === 'guided' ? "default" : "outline"}
                        className="w-full"
                        onClick={startGuidedTour}
                        disabled={tourMode === 'guided'}
                      >
                        <BookOpen className="h-4 w-4 mr-2" />
                        Start Guided Tour
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {audioEnabled ? "Audio guide is enabled. You will hear narration as you explore." : "Click to enable audio narration for your tour."}
                  </p>
                  {tourMode === 'guided' && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-md border border-blue-100">
                      <p className="text-sm text-blue-700 font-medium">Guided Tour in Progress</p>
                      <p className="text-xs text-blue-600 mt-1">
                        Location {currentGuideStep + 1} of {campusLocations.length}
                      </p>
                      <div className="w-full bg-blue-200 h-1.5 rounded-full mt-2">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full"
                          style={{ width: `${((currentGuideStep + 1) / campusLocations.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="w-full md:w-3/4">
                <Tabs defaultValue="tour" className="w-full">
                  <TabsList className="w-full grid grid-cols-3 mb-6">
                    <TabsTrigger value="tour">360° Tour</TabsTrigger>
                    <TabsTrigger value="info">Information</TabsTrigger>
                    <TabsTrigger value="gallery">Photos & Videos</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="tour" className="mt-0">
                    <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                      <div className="aspect-w-16 aspect-h-9 bg-black h-[500px]">
                        <CampusTourViewer location={selectedLocation} audioEnabled={audioEnabled} />
                      </div>
                      <div className="p-4 bg-white border-t border-gray-200">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div>
                            <div className="flex items-center">
                              <h3 className="font-semibold text-lg">{selectedLocation.name}</h3>
                              <Badge variant="outline" className="ml-2 bg-blue-50 text-blue-700 border-blue-200">
                                {selectedLocation.hotspots.length} Hotspots
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500">{selectedLocation.description}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="hidden sm:flex">
                              <MousePointer className="h-4 w-4 mr-1" />
                              Drag
                            </Button>
                            <Button size="sm" variant="outline" className="hidden sm:flex">
                              <ZoomIn className="h-4 w-4 mr-1" />
                              Zoom
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                      <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                        <Compass className="h-4 w-4 mr-2" /> Navigation Tips
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="flex items-start">
                          <span className="inline-block w-4 h-4 bg-blue-200 rounded-full mr-2 mt-0.5"></span>
                          <span className="text-sm text-blue-700">Click and drag to look around the 360° panorama</span>
                        </div>
                        <div className="flex items-start">
                          <span className="inline-block w-4 h-4 bg-blue-200 rounded-full mr-2 mt-0.5"></span>
                          <span className="text-sm text-blue-700">Click on hotspots (blue dots) to get more information</span>
                        </div>
                        <div className="flex items-start">
                          <span className="inline-block w-4 h-4 bg-blue-200 rounded-full mr-2 mt-0.5"></span>
                          <span className="text-sm text-blue-700">Use zoom controls to get a closer look at details</span>
                        </div>
                        <div className="flex items-start">
                          <span className="inline-block w-4 h-4 bg-blue-200 rounded-full mr-2 mt-0.5"></span>
                          <span className="text-sm text-blue-700">Click the video button to watch video tours</span>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="info">
                    <Card>
                      <CardHeader>
                        <CardTitle>{selectedLocation.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="mb-4">{selectedLocation.description}</p>
                        
                        <h4 className="font-semibold mb-2">Key Features:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          {selectedLocation.features?.map((feature, index) => (
                            <div key={index} className="flex items-center bg-gray-50 p-3 rounded-md">
                              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                                <View className="h-4 w-4 text-blue-600" />
                              </div>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        
                        <h4 className="font-semibold mb-2">Points of Interest:</h4>
                        <ul className="space-y-3 mb-4">
                          {selectedLocation.hotspots.map(hotspot => (
                            <li key={hotspot.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                              <div className="flex items-center gap-2 mb-1">
                                <Info className="h-4 w-4 text-blue-600" />
                                <span className="font-medium">{hotspot.title}</span>
                                {hotspot.hasVideo && (
                                  <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                                    Video
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-700 ml-6">{hotspot.content}</p>
                            </li>
                          ))}
                        </ul>
                        
                        <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Did You Know?</h4>
                          <p className="text-gray-700 italic">
                            This facility was renovated in 2022 to incorporate the latest technology and sustainable design principles, reducing energy consumption by 30%.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="gallery">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="rounded-lg overflow-hidden aspect-video">
                        <img 
                          src={selectedLocation.imageUrl} 
                          alt={selectedLocation.name}
                          className="w-full h-full object-cover transition-transform hover:scale-105" 
                        />
                      </div>
                      <div className="rounded-lg overflow-hidden aspect-video">
                        <img 
                          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                          alt="Campus Building"
                          className="w-full h-full object-cover transition-transform hover:scale-105" 
                        />
                      </div>
                      <div className="rounded-lg overflow-hidden aspect-video">
                        <img 
                          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                          alt="Campus Life"
                          className="w-full h-full object-cover transition-transform hover:scale-105" 
                        />
                      </div>
                      <div className="rounded-lg overflow-hidden aspect-video">
                        <img 
                          src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop" 
                          alt="Campus View"
                          className="w-full h-full object-cover transition-transform hover:scale-105" 
                        />
                      </div>
                      <div className="rounded-lg overflow-hidden aspect-video">
                        <img 
                          src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop"
                          alt="Computer Lab"
                          className="w-full h-full object-cover transition-transform hover:scale-105" 
                        />
                      </div>
                      <div className="rounded-lg overflow-hidden aspect-video">
                        <img 
                          src="https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1000&auto=format&fit=crop"
                          alt="Library"
                          className="w-full h-full object-cover transition-transform hover:scale-105" 
                        />
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h3 className="font-semibold text-lg mb-4">Campus Video Showcase</h3>
                      <div className="aspect-video bg-black rounded-lg overflow-hidden">
                        <video 
                          src={selectedLocation.videoUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"} 
                          className="w-full h-full object-contain" 
                          controls
                          poster="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                        />
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
          
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-primary mb-6 flex items-center">
              <Info className="h-6 w-6 mr-2" />
              Virtual Tour Information
            </h2>
            <div className="bg-white p-6 rounded-lg shadow-sm animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Experience DNR Polytechnic in 360°</h3>
                  <p className="text-gray-600 mb-4">
                    Our interactive 360° virtual tour allows you to explore our campus facilities from any device. Navigate through classrooms, labs, hostels, and recreational areas with intuitive controls.
                  </p>
                  <p className="text-gray-600 mb-6">
                    Use the enhanced zoom and drag controls to get an up-close view of our facilities. Click on hotspots throughout the tour to learn more about specific locations.
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 p-3 rounded text-center">
                      <ZoomIn className="h-5 w-5 mx-auto text-blue-700 mb-2" />
                      <span className="text-sm font-medium">Zoom Controls</span>
                    </div>
                    <div className="bg-blue-50 p-3 rounded text-center">
                      <Move className="h-5 w-5 mx-auto text-blue-700 mb-2" />
                      <span className="text-sm font-medium">Drag & Pan</span>
                    </div>
                    <div className="bg-blue-50 p-3 rounded text-center">
                      <Video className="h-5 w-5 mx-auto text-blue-700 mb-2" />
                      <span className="text-sm font-medium">HD Videos</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full sm:w-auto"
                    onClick={startGuidedTour}
                  >
                    Start Guided Tour
                  </Button>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 shadow-md">
                  <video 
                    className="w-full h-full object-cover" 
                    autoPlay 
                    muted 
                    loop
                    playsInline
                    poster="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                  >
                    <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-6">Schedule a Campus Visit</h2>
            <div className="bg-white p-6 rounded-lg shadow-sm animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <p className="text-gray-600 mb-6">
                While our virtual tour offers a comprehensive view of our campus, we welcome prospective students and parents to visit in person. Our staff will be happy to show you around and answer any questions you may have.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Visit Hours</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>Monday to Friday: 9:00 AM - 4:00 PM</li>
                    <li>Saturday: 9:00 AM - 1:00 PM</li>
                    <li>Sunday: Closed</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>Phone: +91 9876543210</li>
                    <li>Email: admissions@dnrpolytechnic.edu</li>
                    <li>Address: 123 College Road, City, State, PIN</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Button variant="outline">Request Campus Tour</Button>
                <Button>Contact Admissions Office</Button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CampusTour;
