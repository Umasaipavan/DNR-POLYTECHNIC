
import { Camera, Map, Image as ImageIcon, Info, Headphones, MousePointer360, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CampusTourViewer from '@/components/CampusTourViewer';
import { useState } from 'react';

// Sample campus locations with descriptions
const campusLocations = [
  {
    id: 1,
    name: "Main Academic Building",
    description: "The central hub for classrooms, administrative offices, and faculty rooms.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-academic-building.jpg",
    hotspots: [
      { id: "info-1", position: { x: 10, y: 20 }, title: "Reception Area", content: "Our welcoming reception desk assists students, parents, and visitors." },
      { id: "info-2", position: { x: 40, y: 50 }, title: "Main Hallway", content: "The central corridor connecting various departments and facilities." }
    ],
    audioGuide: "audio-academic-building.mp3",
    icon: ImageIcon
  },
  {
    id: 2,
    name: "Computer Science Labs",
    description: "State-of-the-art computer labs equipped with the latest hardware and software for practical training.",
    imageUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-cs-labs.jpg",
    hotspots: [
      { id: "info-3", position: { x: 30, y: 40 }, title: "Programming Lab", content: "Equipped with high-performance computers for coding and software development." },
      { id: "info-4", position: { x: 60, y: 30 }, title: "Hardware Lab", content: "Dedicated space for computer hardware assembly and troubleshooting." }
    ],
    audioGuide: "audio-cs-lab.mp3",
    icon: Camera
  },
  {
    id: 3,
    name: "Mechanical Engineering Workshop",
    description: "Comprehensive workshop with modern machinery for hands-on mechanical engineering training.",
    imageUrl: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=1000&auto=format&fit=crop",
    panoramaUrl: "/360-mech-workshop.jpg",
    hotspots: [
      { id: "info-5", position: { x: 20, y: 60 }, title: "Machine Shop", content: "Features various machine tools for metal work and fabrication." },
      { id: "info-6", position: { x: 50, y: 20 }, title: "CAD/CAM Lab", content: "Computer-aided design and manufacturing laboratory." }
    ],
    audioGuide: "audio-mech-workshop.mp3",
    icon: Camera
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
  
  return (
    <div className="min-h-screen bg-gray-50 page-transition-wrapper">
      <Navbar />
      <div className="pt-16"> {/* Added padding to fix header overlap issue */}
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
                    className="w-full justify-start text-left h-auto py-3 mb-2"
                    onClick={() => setSelectedLocation(location)}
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
                  Audio Guide
                </h3>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant={audioEnabled ? "default" : "outline"}
                    className="w-full"
                    onClick={() => setAudioEnabled(!audioEnabled)}
                  >
                    {audioEnabled ? "Audio On" : "Audio Off"}
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {audioEnabled ? "Audio guide is enabled. You will hear narration as you explore." : "Click to enable audio narration for your tour."}
                </p>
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
                            <MousePointer360 className="h-4 w-4 mr-1" />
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
                </TabsContent>
                
                <TabsContent value="info">
                  <Card>
                    <CardHeader>
                      <CardTitle>{selectedLocation.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">{selectedLocation.description}</p>
                      <h4 className="font-semibold mb-2">Key Features:</h4>
                      <ul className="list-disc list-inside space-y-1 mb-4">
                        {selectedLocation.hotspots.map(hotspot => (
                          <li key={hotspot.id}>{hotspot.title} - {hotspot.content}</li>
                        ))}
                      </ul>
                      <h4 className="font-semibold mb-2">Facilities Available:</h4>
                      <p>Various state-of-the-art facilities are available in this area to support student learning and development.</p>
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
                    <div className="rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                      <Camera className="h-10 w-10 text-gray-400" />
                    </div>
                    <div className="rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                      <Camera className="h-10 w-10 text-gray-400" />
                    </div>
                    <div className="rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                      <Camera className="h-10 w-10 text-gray-400" />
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
                    <MousePointer360 className="h-5 w-5 mx-auto text-blue-700 mb-2" />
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
