
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Activities = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <PageHeader 
          title="Campus Activities" 
          description="Engage in a variety of extracurricular activities that enhance your college experience"
        />
        
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <Tabs defaultValue="clubs">
            <TabsList className="mb-8 w-full max-w-md mx-auto grid grid-cols-3">
              <TabsTrigger value="clubs">Clubs & Societies</TabsTrigger>
              <TabsTrigger value="sports">Sports & Games</TabsTrigger>
              <TabsTrigger value="events">Events & Festivals</TabsTrigger>
            </TabsList>
            
            <TabsContent value="clubs" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Technical Club",
                    description: "Enhance your technical skills through workshops, projects, and competitions",
                    details: "The Technical Club organizes various workshops, hackathons, coding competitions, and technical fests. Members get opportunities to work on real-world projects and participate in inter-college events."
                  },
                  {
                    title: "Cultural Club",
                    description: "Express your creativity through arts, music, dance, and drama",
                    details: "The Cultural Club promotes artistic talents in areas like music, dance, theater, and fine arts. It organizes cultural festivals, performances, and competitions throughout the academic year."
                  },
                  {
                    title: "Literary Club",
                    description: "Develop your communication skills through debates, discussions, and writing",
                    details: "The Literary Club focuses on enhancing communication and literary skills. Activities include debates, elocution contests, creative writing workshops, and publishing the college magazine."
                  },
                  {
                    title: "Photography Club",
                    description: "Capture moments and memories through the art of photography",
                    details: "The Photography Club conducts photography workshops, photo walks, exhibitions, and competitions. Members learn techniques, equipment handling, and post-processing skills."
                  },
                  {
                    title: "Social Service Club",
                    description: "Contribute to society through volunteering and community service",
                    details: "The Social Service Club organizes blood donation camps, health awareness programs, environmental campaigns, and visits to orphanages and old age homes."
                  },
                  {
                    title: "Entrepreneurship Cell",
                    description: "Nurture your entrepreneurial spirit and startup ideas",
                    details: "The E-Cell promotes entrepreneurial mindset through startup workshops, business plan competitions, mentor sessions, and networking with successful entrepreneurs."
                  }
                ].map((club, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle>{club.title}</CardTitle>
                      <CardDescription>{club.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">{club.details}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="sports" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Cricket",
                    description: "Join our cricket team and participate in inter-college tournaments",
                    details: "Regular practice sessions, professional coaching, and participation in district and state-level competitions."
                  },
                  {
                    title: "Basketball",
                    description: "Be part of our dynamic basketball team",
                    details: "Indoor court facilities, regular training sessions, and opportunities to represent the college in tournaments."
                  },
                  {
                    title: "Volleyball",
                    description: "Learn teamwork and coordination through volleyball",
                    details: "Well-maintained courts, professional training, and participation in various volleyball tournaments."
                  },
                  {
                    title: "Table Tennis",
                    description: "Show your skills in table tennis tournaments",
                    details: "Indoor facilities with multiple tables, regular practice sessions, and inter-departmental competitions."
                  },
                  {
                    title: "Badminton",
                    description: "Enjoy badminton in our indoor courts",
                    details: "Professional courts, coaching facilities, and opportunities to participate in inter-college tournaments."
                  },
                  {
                    title: "Athletics",
                    description: "Develop speed, strength, and endurance through athletics",
                    details: "Running track, field events training, and participation in athletic meets at various levels."
                  }
                ].map((sport, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle>{sport.title}</CardTitle>
                      <CardDescription>{sport.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">{sport.details}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="events" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Annual Technical Fest",
                    description: "Showcase technical innovations and compete in various technical events",
                    details: "A three-day event featuring technical paper presentations, project exhibitions, coding competitions, robotics challenges, and expert talks."
                  },
                  {
                    title: "Cultural Festival",
                    description: "Celebrate diverse art forms and cultural performances",
                    details: "A vibrant celebration of music, dance, drama, and fine arts with competitions, performances, and celebrity appearances."
                  },
                  {
                    title: "Sports Meet",
                    description: "Compete in various sports and athletics events",
                    details: "Annual sports competition with track and field events, team sports, and individual competitions spread over a week."
                  },
                  {
                    title: "Freshers' Day",
                    description: "Welcome ceremony for new students",
                    details: "A fun-filled event to welcome freshmen with performances, interactive sessions, and talent showcases."
                  },
                  {
                    title: "Farewell Ceremony",
                    description: "Bid goodbye to graduating students",
                    details: "A memorable event to honor final-year students with awards, performances, and reflections on their journey."
                  },
                  {
                    title: "National Level Symposium",
                    description: "Exchange ideas and knowledge with experts and peers",
                    details: "Department-wise symposiums featuring guest lectures, paper presentations, workshops, and panel discussions on emerging trends."
                  }
                ].map((event, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle>{event.title}</CardTitle>
                      <CardDescription>{event.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">{event.details}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Activities;
