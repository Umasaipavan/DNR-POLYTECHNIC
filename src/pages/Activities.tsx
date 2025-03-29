
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CalendarIcon, Users, Activity } from 'lucide-react';

const activitiesData = [
  {
    title: "Sports Events",
    description: "Participate in various sports competitions throughout the academic year",
    details: "Our college hosts several inter-departmental and inter-college sports tournaments including cricket, football, basketball, volleyball, and athletics. Students can join college teams and represent the institution in state and national level competitions.",
    icon: <Activity className="h-8 w-8 text-primary mb-2" />
  },
  {
    title: "Cultural Festivals",
    description: "Showcase your talents in our annual cultural celebrations",
    details: "The annual cultural festival is a three-day extravaganza featuring music, dance, drama, and various other performing arts. Students organize and participate in these events, which attract participants from colleges across the region.",
    icon: <Users className="h-8 w-8 text-primary mb-2" />
  },
  {
    title: "Technical Symposiums",
    description: "Enhance your technical skills through workshops and competitions",
    details: "Each department conducts technical symposiums featuring paper presentations, project exhibitions, coding competitions, and technical quizzes. Industry experts are invited to conduct workshops on emerging technologies and trends.",
    icon: <CalendarIcon className="h-8 w-8 text-primary mb-2" />
  },
  {
    title: "NSS Activities",
    description: "Contribute to social causes through the National Service Scheme",
    details: "Our NSS unit conducts regular activities like blood donation camps, environmental awareness programs, health check-up camps, and village adoption programs. Students can volunteer and earn certificates for their social service.",
    icon: <Users className="h-8 w-8 text-primary mb-2" />
  },
  {
    title: "Professional Clubs",
    description: "Join specialized clubs to develop your professional skills",
    details: "We have various professional clubs like the Coding Club, Robotics Club, Photography Club, and Entrepreneurship Cell. These clubs organize regular activities and provide a platform for students to explore their interests beyond academics.",
    icon: <Activity className="h-8 w-8 text-primary mb-2" />
  },
  {
    title: "Annual Events Calendar",
    description: "Plan your participation in college events throughout the year",
    details: "The college maintains a comprehensive events calendar that is published at the beginning of each academic year. This helps students plan their participation in various activities while balancing their academic commitments.",
    icon: <CalendarIcon className="h-8 w-8 text-primary mb-2" />
  }
];

const Activities = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <PageHeader 
          title="Campus Activities" 
          description="Explore the diverse range of extracurricular activities at DNR Polytechnic"
        />
        
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Holistic Development Through Extracurricular Activities</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              At DNR Polytechnic, we believe in the overall development of students beyond academics. 
              Our diverse range of activities helps students develop leadership skills, teamwork, and creativity.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activitiesData.map((activity, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  {activity.icon}
                  <CardTitle>{activity.title}</CardTitle>
                  <CardDescription>{activity.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{activity.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Activities;
