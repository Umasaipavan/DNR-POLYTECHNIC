
import { Award, Trophy, Star, Medal, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const achievementData = {
  accreditations: [
    {
      id: 1,
      title: "AICTE Approved Institution",
      description: "All programs approved by the All India Council for Technical Education (AICTE)",
      year: "Since 1997",
      icon: Award
    },
    {
      id: 2,
      title: "ISO 9001:2015 Certified",
      description: "Certified for quality management systems in educational services",
      year: "Since 2010",
      icon: Award
    }
  ],
  rankings: [
    {
      id: 1,
      title: "Top 10 Polytechnics in South India",
      description: "Ranked 8th among all polytechnic colleges in South India by Technical Education Review",
      year: "2023",
      icon: Trophy
    },
    {
      id: 2,
      title: "Best Infrastructure Award",
      description: "Recognized for outstanding infrastructure facilities among technical institutions",
      year: "2022",
      icon: Trophy
    }
  ],
  facultyAchievements: [
    {
      id: 1,
      title: "Dr. K. Ramesh - Outstanding Educator Award",
      description: "Received the State Technical Education Excellence Award for contributions to Mechanical Engineering",
      year: "2023",
      icon: Star
    },
    {
      id: 2,
      title: "Prof. S. Lakshmi - Research Publication",
      description: "Published 15 research papers in international journals on emerging technologies in Computer Science",
      year: "2021-2023",
      icon: Star
    }
  ],
  studentAchievements: [
    {
      id: 1,
      title: "National Level Technical Competition Winners",
      description: "CSE department students won first place in the National Level Technical Project Competition",
      year: "2023",
      icon: Medal
    },
    {
      id: 2,
      title: "100% Placement Record",
      description: "Computer Science and Electronics departments achieved 100% placement record for three consecutive years",
      year: "2020-2023",
      icon: Users
    },
    {
      id: 3,
      title: "Sports Championships",
      description: "College cricket team won the Inter-Polytechnic State Level Tournament",
      year: "2022",
      icon: Medal
    }
  ]
};

const Achievements = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Achievements & Awards" 
        description="Celebrating excellence and recognition in academia and beyond"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Accreditations & Certifications</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievementData.accreditations.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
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
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Rankings & Recognitions</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {achievementData.rankings.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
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
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Faculty Achievements</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {achievementData.facultyAchievements.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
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
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Student Achievements</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievementData.studentAchievements.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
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
        </section>
      </div>
    </div>
  );
};

export default Achievements;
