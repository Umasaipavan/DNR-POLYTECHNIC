
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, Clock, MapPin, Award, Building } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="About DNR Polytechnic" 
        description="Established in 1992, building careers through quality technical education"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <section className="mb-16">
          <Card>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-4">Our Vision</h2>
                  <p className="text-gray-600 mb-6">
                    To be a premier institution for technical education, producing competent and ethical professionals to meet the emerging technological needs of the society and industry.
                  </p>
                  
                  <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>To impart quality technical education through innovative teaching-learning processes</li>
                    <li>To develop skilled manpower to cater to the changing needs of industry</li>
                    <li>To foster industry-institution interaction for knowledge sharing</li>
                    <li>To inculcate ethical values and leadership qualities in students</li>
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-gray-200 rounded-lg overflow-hidden w-full max-w-md aspect-video flex items-center justify-center">
                    <Building className="h-24 w-24 text-gray-400" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Key Highlights</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-lg">
                  <GraduationCap className="h-6 w-6 mr-2 text-primary" />
                  Educational Excellence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  AICTE approved programs with industry-aligned curriculum and consistently high academic performance.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-lg">
                  <Award className="h-6 w-6 mr-2 text-primary" />
                  Accreditations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  NBA accredited programs and ISO 9001:2015 certified for quality management systems in education.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-lg">
                  <Users className="h-6 w-6 mr-2 text-primary" />
                  Placement Record
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Excellent placement record with over 85% students placed in reputed companies every year.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Our History</h2>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-6">
                <p className="text-gray-600">
                  DNR Polytechnic was established in 1992 with a vision to provide quality technical education to students from all sections of society. Starting with just two departments - Mechanical and Electronics Engineering, the institute has grown to become one of the leading polytechnics in the region.
                </p>
                <p className="text-gray-600">
                  Over the past three decades, the institution has consistently upgraded its infrastructure, expanded its programs, and enhanced its teaching methodologies to keep pace with the rapidly evolving technological landscape.
                </p>
                <p className="text-gray-600">
                  The polytechnic has produced over 15,000 diploma engineers who are successfully employed in various industries across the country and abroad, making valuable contributions to their organizations and the society at large.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">At a Glance</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-10 w-10 mx-auto text-primary mb-3" />
                <h3 className="text-2xl font-bold mb-1">1992</h3>
                <p className="text-gray-600">Year Established</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-10 w-10 mx-auto text-primary mb-3" />
                <h3 className="text-2xl font-bold mb-1">2,500+</h3>
                <p className="text-gray-600">Current Students</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <GraduationCap className="h-10 w-10 mx-auto text-primary mb-3" />
                <h3 className="text-2xl font-bold mb-1">15,000+</h3>
                <p className="text-gray-600">Alumni Network</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="h-10 w-10 mx-auto text-primary mb-3" />
                <h3 className="text-2xl font-bold mb-1">25 Acres</h3>
                <p className="text-gray-600">Campus Area</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
