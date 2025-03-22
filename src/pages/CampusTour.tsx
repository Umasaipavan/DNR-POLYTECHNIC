
import { Camera, Map, Image as ImageIcon, Info } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Sample campus locations with descriptions
const campusLocations = [
  {
    id: 1,
    name: "Main Academic Building",
    description: "The central hub for classrooms, administrative offices, and faculty rooms.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop",
    icon: ImageIcon
  },
  {
    id: 2,
    name: "Computer Science Labs",
    description: "State-of-the-art computer labs equipped with the latest hardware and software for practical training.",
    imageUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop",
    icon: Camera
  },
  {
    id: 3,
    name: "Mechanical Engineering Workshop",
    description: "Comprehensive workshop with modern machinery for hands-on mechanical engineering training.",
    imageUrl: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=1000&auto=format&fit=crop",
    icon: Camera
  },
  {
    id: 4,
    name: "Electronics Labs",
    description: "Fully-equipped electronics laboratories for circuit design, simulation, and testing.",
    imageUrl: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=1000&auto=format&fit=crop",
    icon: Camera
  },
  {
    id: 5,
    name: "Library & Knowledge Center",
    description: "Spacious library with thousands of books, digital resources, and study areas.",
    imageUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1000&auto=format&fit=crop",
    icon: Camera
  },
  {
    id: 6,
    name: "Student Hostel",
    description: "Modern hostel facilities with comfortable accommodations, dining hall, and recreation areas.",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop",
    icon: Camera
  },
  {
    id: 7,
    name: "Sports Complex",
    description: "Comprehensive sports facilities including cricket field, basketball court, and indoor games.",
    imageUrl: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1000&auto=format&fit=crop",
    icon: Camera
  },
  {
    id: 8,
    name: "Cafeteria",
    description: "Spacious cafeteria serving nutritious and affordable meals throughout the day.",
    imageUrl: "https://images.unsplash.com/photo-1606788075819-9574a6edfab3?q=80&w=1000&auto=format&fit=crop",
    icon: Camera
  }
];

const CampusTour = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Campus Tour" 
        description="Explore our state-of-the-art facilities and vibrant campus life"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <section className="mb-16">
          <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center">
              <Map className="h-6 w-6 mr-2" />
              Interactive Campus Map
            </h2>
            <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
              {/* Placeholder for an interactive map */}
              <div className="flex items-center justify-center h-full bg-gray-200">
                <div className="text-center p-8">
                  <Map className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 mb-4">Interactive campus map would be embedded here</p>
                  <Button variant="outline" size="sm">
                    View Full Map
                  </Button>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="bg-blue-50">Academic Buildings</Button>
              <Button variant="outline" size="sm" className="bg-green-50">Labs & Workshops</Button>
              <Button variant="outline" size="sm" className="bg-yellow-50">Hostels</Button>
              <Button variant="outline" size="sm" className="bg-purple-50">Sports Facilities</Button>
              <Button variant="outline" size="sm" className="bg-red-50">Cafeteria & Dining</Button>
            </div>
          </div>
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6 flex items-center">
            <Camera className="h-6 w-6 mr-2" />
            Campus Photo Gallery
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campusLocations.map((location) => (
              <Card key={location.id} className="overflow-hidden group">
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <img 
                    src={location.imageUrl} 
                    alt={location.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <location.icon className="h-5 w-5 mr-2 text-primary" />
                    {location.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{location.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6 flex items-center">
            <Info className="h-6 w-6 mr-2" />
            Virtual Tour Information
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-semibold mb-4">Experience DNR Polytechnic in 360°</h3>
                <p className="text-gray-600 mb-4">
                  Immerse yourself in our campus with our interactive 360° virtual tour. Explore classrooms, labs, hostels, and recreational areas from the comfort of your home.
                </p>
                <p className="text-gray-600 mb-6">
                  The virtual tour provides a realistic view of our facilities and helps prospective students and parents understand the learning environment we offer.
                </p>
                <Button className="w-full sm:w-auto">Launch Virtual Tour</Button>
              </div>
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                <div className="flex items-center justify-center h-full bg-gray-200">
                  <div className="text-center p-8">
                    <Camera className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500">360° Virtual Tour Placeholder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Schedule a Campus Visit</h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-600 mb-6">
              We welcome prospective students and parents to visit our campus in person. Our staff will be happy to show you around and answer any questions you may have about our programs and facilities.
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
