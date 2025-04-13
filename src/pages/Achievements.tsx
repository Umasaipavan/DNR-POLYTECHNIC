
import { Award, Trophy, Star, Medal, Users, Certificate, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const achievementData = {
  accreditations: [
    {
      id: 1,
      title: "AICTE Approved Institution",
      description: "All programs approved by the All India Council for Technical Education (AICTE)",
      year: "Since 1997",
      icon: Award,
      image: "https://images.unsplash.com/photo-1569314039732-c2a2347a9be7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      title: "ISO 9001:2015 Certified",
      description: "Certified for quality management systems in educational services",
      year: "Since 2010",
      icon: Certificate,
      image: "https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    }
  ],
  rankings: [
    {
      id: 1,
      title: "Top 10 Polytechnics in South India",
      description: "Ranked 8th among all polytechnic colleges in South India by Technical Education Review",
      year: "2023",
      icon: Trophy,
      image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      title: "Best Infrastructure Award",
      description: "Recognized for outstanding infrastructure facilities among technical institutions",
      year: "2022",
      icon: Trophy,
      image: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    }
  ],
  facultyAchievements: [
    {
      id: 1,
      title: "Dr. K. Ramesh - Outstanding Educator Award",
      description: "Received the State Technical Education Excellence Award for contributions to Mechanical Engineering",
      year: "2023",
      icon: Star,
      image: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      title: "Prof. S. Lakshmi - Research Publication",
      description: "Published 15 research papers in international journals on emerging technologies in Computer Science",
      year: "2021-2023",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    }
  ],
  studentAchievements: [
    {
      id: 1,
      title: "National Level Technical Competition Winners",
      description: "CSE department students won first place in the National Level Technical Project Competition",
      year: "2023",
      icon: Medal,
      image: "https://images.unsplash.com/photo-1560523159-4a9692d222f9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      title: "100% Placement Record",
      description: "Computer Science and Electronics departments achieved 100% placement record for three consecutive years",
      year: "2020-2023",
      icon: Users,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 3,
      title: "Sports Championships",
      description: "College cricket team won the Inter-Polytechnic State Level Tournament",
      year: "2022",
      icon: Medal,
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    }
  ]
};

const galleryImages = [
  {
    id: 1,
    title: "Excellence Award Ceremony 2023",
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "National Science Exhibition",
    image: "https://images.unsplash.com/photo-1575503802870-45de6a6217c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Technical Symposium",
    image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Academic Partnership Signing",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Robotics Competition",
    image: "https://images.unsplash.com/photo-1527430253228-e93688616381?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Cultural Festival Awards",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
  },
];

const Achievements = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Achievements & Awards" 
        description="Celebrating excellence and recognition in academia and beyond"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="accreditations" className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-flex grid-cols-5 h-auto mb-8">
            <TabsTrigger value="accreditations">Accreditations</TabsTrigger>
            <TabsTrigger value="rankings">Rankings</TabsTrigger>
            <TabsTrigger value="faculty">Faculty</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
          </TabsList>
          
          <TabsContent value="accreditations">
            <div className="grid gap-6 md:grid-cols-2">
              {achievementData.accreditations.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <CardHeader className="flex flex-row items-center space-x-4">
                    <item.icon className="h-6 w-6 text-primary" />
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-500 mb-2">{item.year}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="rankings">
            <div className="grid gap-6 md:grid-cols-2">
              {achievementData.rankings.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <CardHeader className="flex flex-row items-center space-x-4">
                    <item.icon className="h-6 w-6 text-primary" />
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-500 mb-2">{item.year}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="faculty">
            <div className="grid gap-6 md:grid-cols-2">
              {achievementData.facultyAchievements.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <CardHeader className="flex flex-row items-center space-x-4">
                    <item.icon className="h-6 w-6 text-primary" />
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-500 mb-2">{item.year}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="students">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {achievementData.studentAchievements.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <CardHeader className="flex flex-row items-center space-x-4">
                    <item.icon className="h-6 w-6 text-primary" />
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-500 mb-2">{item.year}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="gallery">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((item) => (
                <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-md">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <h3 className="text-white font-medium p-4">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Achievements;
