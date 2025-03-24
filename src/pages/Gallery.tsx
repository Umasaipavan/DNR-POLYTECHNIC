
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, Users, Trophy, BookOpen, Laptop, Wrench, Building, LucideIcon } from 'lucide-react';

interface GalleryCategory {
  id: string;
  label: string;
  icon: LucideIcon;
  images: GalleryImage[];
}

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
}

const galleryData: GalleryCategory[] = [
  {
    id: "campus",
    label: "Campus",
    icon: Building,
    images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop",
        alt: "Main Building",
        caption: "The main academic block housing classrooms and administrative offices"
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1000&auto=format&fit=crop",
        alt: "College Library",
        caption: "Our well-stocked library with over 50,000 books and digital resources"
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop",
        alt: "College Auditorium",
        caption: "500-seater auditorium for events, seminars and cultural activities"
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=1000&auto=format&fit=crop",
        alt: "Campus Gardens",
        caption: "Lush green spaces providing a serene learning environment"
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1606788075819-9574a6edfab3?q=80&w=1000&auto=format&fit=crop",
        alt: "College Cafeteria",
        caption: "Modern cafeteria serving nutritious meals at affordable prices"
      },
      {
        id: 6,
        src: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1000&auto=format&fit=crop",
        alt: "Sports Field",
        caption: "Outdoor sports facilities for cricket, football and athletics"
      },
      {
        id: 7,
        src: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1000&auto=format&fit=crop",
        alt: "Administrative Building",
        caption: "Modern administrative offices with student support services"
      },
      {
        id: 8,
        src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop",
        alt: "College Entrance",
        caption: "The welcoming entrance to our prestigious campus"
      }
    ]
  },
  {
    id: "labs",
    label: "Laboratories",
    icon: Laptop,
    images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop",
        alt: "Computer Laboratory",
        caption: "Advanced computer lab with 60 workstations and latest software"
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=1000&auto=format&fit=crop",
        alt: "Electronics Laboratory",
        caption: "Well-equipped electronics lab for circuit design and testing"
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1532094349884-543019a69b2f?q=80&w=1000&auto=format&fit=crop",
        alt: "Physics Laboratory",
        caption: "Physics lab with modern equipment for practical experiments"
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?q=80&w=1000&auto=format&fit=crop",
        alt: "Chemistry Laboratory",
        caption: "Chemistry lab equipped with safety features and apparatus"
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=1000&auto=format&fit=crop",
        alt: "Mechanical Workshop",
        caption: "Mechanical engineering workshop with various tools and machines"
      },
      {
        id: 6,
        src: "https://images.unsplash.com/photo-1613859343966-01dba4793244?q=80&w=1000&auto=format&fit=crop",
        alt: "Robotics Lab",
        caption: "State-of-the-art robotics laboratory with advanced equipment"
      },
      {
        id: 7,
        src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop",
        alt: "Civil Engineering Lab",
        caption: "Civil engineering laboratory for material testing and analysis"
      }
    ]
  },
  {
    id: "workshops",
    label: "Workshops",
    icon: Wrench,
    images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1000&auto=format&fit=crop",
        alt: "Technical Workshop",
        caption: "Industry experts conducting technical workshop for students"
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1597589022928-bb4002c099ec?q=80&w=1000&auto=format&fit=crop",
        alt: "Robotics Workshop",
        caption: "Students learning robotics and automation technologies"
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1624969862293-b084f804a9d2?q=80&w=1000&auto=format&fit=crop",
        alt: "IoT Workshop",
        caption: "Internet of Things workshop with practical demonstrations"
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=1000&auto=format&fit=crop",
        alt: "Soft Skills Training",
        caption: "Workshop on communication and soft skills development"
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
        alt: "Career Development",
        caption: "Career guidance and development workshop with industry experts"
      }
    ]
  },
  {
    id: "events",
    label: "Events",
    icon: Trophy,
    images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop",
        alt: "Annual Day Celebration",
        caption: "Students performing on the annual day celebration"
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
        alt: "Technical Festival",
        caption: "Students showcasing projects at the annual tech fest"
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1529516548873-9ce57c8f155e?q=80&w=1000&auto=format&fit=crop",
        alt: "Annual Sports Meet",
        caption: "Students participating in various sports competitions"
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop",
        alt: "Graduation Ceremony",
        caption: "Proud graduates receiving their diplomas"
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1504680177321-2e6a879aac86?q=80&w=1000&auto=format&fit=crop",
        alt: "Cultural Festival",
        caption: "Students showcasing their talents in the cultural festival"
      },
      {
        id: 6,
        src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop",
        alt: "College Symposium",
        caption: "Academic symposium with keynote speeches and panel discussions"
      }
    ]
  },
  {
    id: "students",
    label: "Student Life",
    icon: Users,
    images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop",
        alt: "Classroom Session",
        caption: "Interactive classroom session with engaged students"
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop",
        alt: "Group Study",
        caption: "Students engaged in collaborative learning"
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
        alt: "Project Work",
        caption: "Students working on practical projects"
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1604754742629-3e0474f58991?q=80&w=1000&auto=format&fit=crop",
        alt: "Hostel Life",
        caption: "Students enjoying community living in college hostels"
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop",
        alt: "Cultural Activity",
        caption: "Students participating in cultural activities"
      },
      {
        id: 6,
        src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1000&auto=format&fit=crop",
        alt: "Campus Hangout",
        caption: "Students socializing and relaxing between classes"
      },
      {
        id: 7,
        src: "https://images.unsplash.com/photo-1560523160-754a9e25c68f?q=80&w=1000&auto=format&fit=crop",
        alt: "Student Presentation",
        caption: "Student presenting their project work to classmates"
      }
    ]
  },
  {
    id: "achievements",
    label: "Achievements",
    icon: Trophy,
    images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1594394489019-e72a1ee9fc98?q=80&w=1000&auto=format&fit=crop",
        alt: "National Competition Winners",
        caption: "Our students winning the national technical competition"
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1589930361430-44e8b3c161a4?q=80&w=1000&auto=format&fit=crop",
        alt: "Research Recognition",
        caption: "Faculty receiving award for outstanding research contribution"
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1551410224-699683e15636?q=80&w=1000&auto=format&fit=crop",
        alt: "Hackathon Winners",
        caption: "Students receiving prize at the inter-college hackathon"
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1000&auto=format&fit=crop",
        alt: "Sports Champions",
        caption: "Our college team winning the inter-polytechnic sports championship"
      }
    ]
  }
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Gallery" 
        description="Visual journey through our campus, events, and student activities"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="campus" className="w-full">
          <div className="mb-8 overflow-x-auto">
            <TabsList className="h-auto inline-flex">
              {galleryData.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  <category.icon className="h-4 w-4 mr-2" />
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          
          {galleryData.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.images.map((image) => (
                  <div 
                    key={image.id} 
                    className="group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 bg-white"
                  >
                    <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-lg">{image.alt}</h3>
                      <p className="text-gray-600 text-sm mt-1">{image.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Gallery;
