
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BriefcaseIcon, GraduationCap, Clock, MapPin } from 'lucide-react';

const jobOpenings = [
  {
    title: "Assistant Professor - Computer Science",
    department: "Computer Science Engineering",
    experience: "3-5 years",
    location: "Main Campus",
    requirements: [
      "M.Tech/M.E in Computer Science or related field",
      "Expertise in Programming Languages and Database Management",
      "Published research papers preferred"
    ]
  },
  {
    title: "Senior Lab Instructor - Electronics",
    department: "Electronics Engineering",
    experience: "2-4 years",
    location: "Main Campus",
    requirements: [
      "B.Tech/B.E in Electronics Engineering",
      "Hands-on experience with electronic equipment",
      "Good communication skills"
    ]
  }
];

const FacultyRecruitment = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Faculty Recruitment" 
        description="Join our team of dedicated educators and professionals"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {jobOpenings.map((job, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BriefcaseIcon className="h-5 w-5 text-primary" />
                  {job.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3 mb-6">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-gray-500" />
                    <span>{job.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{job.experience} experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>{job.location}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-medium mb-2">Requirements:</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {job.requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
                
                <Button>Apply Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FacultyRecruitment;
