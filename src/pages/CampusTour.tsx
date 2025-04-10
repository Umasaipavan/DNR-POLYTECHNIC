import { Camera, Map, Image as ImageIcon, Info, Headphones, MousePointer, ChevronRight, Compass, View, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CampusTourViewer from '@/components/CampusTourViewer';
import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';

const campusLocations = [
  {
    id: 1,
    name: "Main Academic Building",
    description: "The central hub for classrooms, administrative offices, and faculty rooms.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-academic-building.jpg",
    hotspots: [
      { id: "info-1", position: { x: 10, y: 20 }, title: "Reception Area", content: "Our welcoming reception desk assists students, parents, and visitors with inquiries and directions.", hasImage: true },
      { id: "info-2", position: { x: 40, y: 50 }, title: "Main Hallway", content: "The central corridor connecting various departments and facilities, featuring displays of student achievements.", hasImage: true, hasVideo: true },
      { id: "info-3", position: { x: 70, y: 30 }, title: "Administrative Office", content: "Where students can handle admission procedures, fee payments, and obtain official documents.", hasVideo: true }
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
    hotspots: [
      { id: "info-4", position: { x: 30, y: 40 }, title: "Programming Lab", content: "Equipped with high-performance computers for coding and software development projects.", hasImage: true },
      { id: "info-5", position: { x: 60, y: 30 }, title: "Hardware Lab", content: "Dedicated space for computer hardware assembly, networking, and troubleshooting exercises.", hasImage: true, hasVideo: true },
      { id: "info-6", position: { x: 20, y: 70 }, title: "Research Corner", content: "A quiet area where students can work on advanced research projects and collaborate with faculty.", hasVideo: true }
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
      { id: "info-7", position: { x: 20, y: 60 }, title: "Machine Shop", content: "Features various machine tools for metal work and fabrication, including lathes and milling machines.", hasImage: true },
      { id: "info-8", position: { x: 50, y: 20 }, title: "CAD/CAM Lab", content: "Computer-aided design and manufacturing laboratory with industry-standard software and equipment.", hasImage: true, hasVideo: true },
      { id: "info-9", position: { x: 80, y: 40 }, title: "Material Testing Area", content: "Where students conduct experiments to test the strength and properties of various materials.", hasVideo: true }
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
      { id: "info-7", position: { x: 40, y: 30 }, title: "Circuit Design Area", content: "Workstations for designing and testing electronic circuits." },
      { id: "info-8", position: { x: 70, y: 50 }, title: "Microcontroller Lab", content: "Specialized lab for programming and testing microcontrollers." }
    ],
    audioGuide: "audio-electronics-lab.mp3",
    icon: Camera
  },
  {
    id: 5,
    name: "Library & Knowledge Center",
    description: "Spacious library with thousands of books, digital resources, and study areas.",
    imageUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-library.jpg",
    hotspots: [
      { id: "info-9", position: { x: 20, y: 40 }, title: "Reading Area", content: "Quiet space for individual study and reading." },
      { id: "info-10", position: { x: 50, y: 60 }, title: "Digital Resources Section", content: "Computers for accessing online journals and e-books." }
    ],
    audioGuide: "audio-library.mp3",
    icon: Camera
  },
  {
    id: 6,
    name: "Student Hostel",
    description: "Modern hostel facilities with comfortable accommodations, dining hall, and recreation areas.",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-hostel.jpg",
    hotspots: [
      { id: "info-11", position: { x: 30, y: 30 }, title: "Student Room", content: "Well-furnished rooms with essential amenities for comfortable stay." },
      { id: "info-12", position: { x: 60, y: 40 }, title: "Common Room", content: "Recreational space with indoor games and television." }
    ],
    audioGuide: "audio-hostel.mp3",
    icon: Camera
  },
  {
    id: 7,
    name: "Sports Complex",
    description: "Comprehensive sports facilities including cricket field, basketball court, and indoor games.",
    imageUrl: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-sports.jpg",
    hotspots: [
      { id: "info-13", position: { x: 40, y: 20 }, title: "Indoor Stadium", content: "Multipurpose indoor court for badminton, basketball, and other sports." },
      { id: "info-14", position: { x: 70, y: 60 }, title: "Fitness Center", content: "Modern gym equipment for physical fitness." }
    ],
    audioGuide: "audio-sports.mp3",
    icon: Camera
  },
  {
    id: 8,
    name: "Cafeteria",
    description: "Spacious cafeteria serving nutritious and affordable meals throughout the day.",
    imageUrl: "https://images.unsplash.com/photo-1606788075819-9574a6edfab3?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-cafeteria.jpg",
    hotspots: [
      { id: "info-15", position: { x: 30, y: 50 }, title: "Dining Area", content: "Spacious seating arrangements for students and staff." },
      { id: "info-16", position: { x: 60, y: 40 }, title: "Food Counter", content: "Serves a variety of nutritious meals and snacks." }
    ],
    audioGuide: "audio-cafeteria.mp3",
    icon: Camera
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
      <div className="pt-24">
        <PageHeader 
          title="Interactive Campus Tour" 
          description="Explore our state-of-the-art facilities and vibrant campus life in 360°"
        />
      </div>
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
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
                  <TabsTrigger value="gallery">Photos</TabsTrigger>
                </TabsList>
                
                <TabsContent value="tour" className="mt-0">
                  <div className="bg-gray-100 rounded-lg overflow-hidden">
                    <div className="aspect-w-16 aspect-h-9">
                      <CampusTourViewer location={selectedLocation} audioEnabled={audioEnabled} />
                    </div>
                    <div className="p-4 bg-white border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{selectedLocation.name}</h3>
                          <p className="text-sm text-gray-500">{selectedLocation.description}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <MousePointer className="h-4 w-4 mr-1" />
                            Rotate
                          </Button>
                          <Button size="sm" variant="outline">
                            <Info className="h-4 w-4 mr-1" />
                            Hotspots
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                      <Compass className="h-4 w-4 mr-2" /> Navigation Tips
                    </h4>
                    <ul className="space-y-1 text-sm text-blue-700">
                      <li className="flex items-start">
                        <span className="inline-block w-4 h-4 bg-blue-200 rounded-full mr-2 mt-0.5"></span>
                        Click and drag to look around the 360° panorama
                      </li>
                      <li className="flex items-start">
                        <span className="inline-block w-4 h-4 bg-blue-200 rounded-full mr-2 mt-0.5"></span>
                        Click on hotspots (blue dots) to get more information
                      </li>
                      <li className="flex items-start">
                        <span className="inline-block w-4 h-4 bg-blue-200 rounded-full mr-2 mt-0.5"></span>
                        Use zoom controls to get a closer look at details
                      </li>
                    </ul>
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
                      <ul className="list-disc list-inside space-y-1 mb-4">
                        {selectedLocation.hotspots.map(hotspot => (
                          <li key={hotspot.id} className="text-gray-700">
                            <span className="font-medium">{hotspot.title}</span> - {hotspot.content}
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
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg overflow-hidden">
                      <img 
                        src={selectedLocation.imageUrl} 
                        alt={selectedLocation.name}
                        className="w-full h-48 object-cover" 
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop" 
                        alt="Campus View"
                        className="w-full h-48 object-cover" 
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                        alt="Campus Building"
                        className="w-full h-48 object-cover" 
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                        alt="Campus Life"
                        className="w-full h-48 object-cover" 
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
                  Click on hotspots throughout the tour to learn more about specific locations and facilities. Enable the audio guide for a narrated experience of our campus.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <MousePointer className="h-5 w-5 mx-auto text-blue-700 mb-2" />
                    <span className="text-sm font-medium">Pan & Zoom</span>
                  </div>
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <Map className="h-5 w-5 mx-auto text-blue-700 mb-2" />
                    <span className="text-sm font-medium">Navigate</span>
                  </div>
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <Info className="h-5 w-5 mx-auto text-blue-700 mb-2" />
                    <span className="text-sm font-medium">Hotspots</span>
                  </div>
                </div>
                <Button className="w-full sm:w-auto">Start Guided Tour</Button>
              </div>
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                <div className="flex items-center justify-center h-full bg-gray-200">
                  <div className="text-center p-8">
                    <Camera className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500">360° Virtual Tour Preview</p>
                  </div>
                </div>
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
  );
};

export default CampusTour;
