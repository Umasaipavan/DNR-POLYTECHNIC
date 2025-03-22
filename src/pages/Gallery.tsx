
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
        src: "https://placehold.co/600x400/e6f7ff/0078b3?text=Main+Building",
        alt: "Main Building",
        caption: "The main academic block housing classrooms and administrative offices"
      },
      {
        id: 2,
        src: "https://placehold.co/600x400/e6f7ff/0078b3?text=Library",
        alt: "College Library",
        caption: "Our well-stocked library with over 50,000 books and digital resources"
      },
      {
        id: 3,
        src: "https://placehold.co/600x400/e6f7ff/0078b3?text=Auditorium",
        alt: "College Auditorium",
        caption: "500-seater auditorium for events, seminars and cultural activities"
      },
      {
        id: 4,
        src: "https://placehold.co/600x400/e6f7ff/0078b3?text=Green+Campus",
        alt: "Campus Gardens",
        caption: "Lush green spaces providing a serene learning environment"
      },
      {
        id: 5,
        src: "https://placehold.co/600x400/e6f7ff/0078b3?text=Cafeteria",
        alt: "College Cafeteria",
        caption: "Modern cafeteria serving nutritious meals at affordable prices"
      },
      {
        id: 6,
        src: "https://placehold.co/600x400/e6f7ff/0078b3?text=Sports+Field",
        alt: "Sports Field",
        caption: "Outdoor sports facilities for cricket, football and athletics"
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
        src: "https://placehold.co/600x400/fff5e6/cc7a00?text=Computer+Lab",
        alt: "Computer Laboratory",
        caption: "Advanced computer lab with 60 workstations and latest software"
      },
      {
        id: 2,
        src: "https://placehold.co/600x400/fff5e6/cc7a00?text=Electronics+Lab",
        alt: "Electronics Laboratory",
        caption: "Well-equipped electronics lab for circuit design and testing"
      },
      {
        id: 3,
        src: "https://placehold.co/600x400/fff5e6/cc7a00?text=Physics+Lab",
        alt: "Physics Laboratory",
        caption: "Physics lab with modern equipment for practical experiments"
      },
      {
        id: 4,
        src: "https://placehold.co/600x400/fff5e6/cc7a00?text=Chemistry+Lab",
        alt: "Chemistry Laboratory",
        caption: "Chemistry lab equipped with safety features and apparatus"
      },
      {
        id: 5,
        src: "https://placehold.co/600x400/fff5e6/cc7a00?text=Mechanical+Workshop",
        alt: "Mechanical Workshop",
        caption: "Mechanical engineering workshop with various tools and machines"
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
        src: "https://placehold.co/600x400/e6ffe6/007300?text=Technical+Workshop",
        alt: "Technical Workshop",
        caption: "Industry experts conducting technical workshop for students"
      },
      {
        id: 2,
        src: "https://placehold.co/600x400/e6ffe6/007300?text=Robotics+Workshop",
        alt: "Robotics Workshop",
        caption: "Students learning robotics and automation technologies"
      },
      {
        id: 3,
        src: "https://placehold.co/600x400/e6ffe6/007300?text=IoT+Workshop",
        alt: "IoT Workshop",
        caption: "Internet of Things workshop with practical demonstrations"
      },
      {
        id: 4,
        src: "https://placehold.co/600x400/e6ffe6/007300?text=Soft+Skills",
        alt: "Soft Skills Training",
        caption: "Workshop on communication and soft skills development"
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
        src: "https://placehold.co/600x400/ffe6e6/cc0000?text=Annual+Day",
        alt: "Annual Day Celebration",
        caption: "Students performing on the annual day celebration"
      },
      {
        id: 2,
        src: "https://placehold.co/600x400/ffe6e6/cc0000?text=Tech+Fest",
        alt: "Technical Festival",
        caption: "Students showcasing projects at the annual tech fest"
      },
      {
        id: 3,
        src: "https://placehold.co/600x400/ffe6e6/cc0000?text=Sports+Meet",
        alt: "Annual Sports Meet",
        caption: "Students participating in various sports competitions"
      },
      {
        id: 4,
        src: "https://placehold.co/600x400/ffe6e6/cc0000?text=Graduation+Day",
        alt: "Graduation Ceremony",
        caption: "Proud graduates receiving their diplomas"
      },
      {
        id: 5,
        src: "https://placehold.co/600x400/ffe6e6/cc0000?text=Cultural+Fest",
        alt: "Cultural Festival",
        caption: "Students showcasing their talents in the cultural festival"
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
        src: "https://placehold.co/600x400/e6e6ff/0000cc?text=Classroom",
        alt: "Classroom Session",
        caption: "Interactive classroom session with engaged students"
      },
      {
        id: 2,
        src: "https://placehold.co/600x400/e6e6ff/0000cc?text=Group+Study",
        alt: "Group Study",
        caption: "Students engaged in collaborative learning"
      },
      {
        id: 3,
        src: "https://placehold.co/600x400/e6e6ff/0000cc?text=Project+Work",
        alt: "Project Work",
        caption: "Students working on practical projects"
      },
      {
        id: 4,
        src: "https://placehold.co/600x400/e6e6ff/0000cc?text=Hostel+Life",
        alt: "Hostel Life",
        caption: "Students enjoying community living in college hostels"
      },
      {
        id: 5,
        src: "https://placehold.co/600x400/e6e6ff/0000cc?text=Cultural+Activity",
        alt: "Cultural Activity",
        caption: "Students participating in cultural activities"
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
