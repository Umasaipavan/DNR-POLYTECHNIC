
import { Book, Briefcase, GraduationCap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const courses = [
  {
    id: 1,
    name: "Diploma in Computer Science Engineering",
    duration: "3 Years",
    subjects: [
      "Programming Fundamentals",
      "Database Management",
      "Computer Networks",
      "Web Development"
    ],
    careers: [
      "Software Developer",
      "System Administrator",
      "Database Administrator",
      "Web Developer"
    ]
  },
  {
    id: 2,
    name: "Diploma in Mechanical Engineering",
    duration: "3 Years",
    subjects: [
      "Engineering Mechanics",
      "Thermodynamics",
      "Machine Design",
      "Manufacturing Processes"
    ],
    careers: [
      "Mechanical Engineer",
      "CAD Designer",
      "Production Supervisor",
      "Quality Control Engineer"
    ]
  }
];

const CourseDetails = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Course Details" 
        description="Explore our comprehensive diploma programs"
      />
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  <span>{course.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="font-semibold flex items-center mb-2">
                    <Book className="h-5 w-5 mr-2 text-primary" />
                    Duration
                  </h3>
                  <p className="text-gray-600">{course.duration}</p>
                </div>
                <div>
                  <h3 className="font-semibold flex items-center mb-2">
                    <Book className="h-5 w-5 mr-2 text-primary" />
                    Subjects
                  </h3>
                  <ul className="list-disc list-inside text-gray-600">
                    {course.subjects.map((subject, index) => (
                      <li key={index}>{subject}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold flex items-center mb-2">
                    <BriefcaseIcon className="h-5 w-5 mr-2 text-primary" />
                    Career Opportunities
                  </h3>
                  <ul className="list-disc list-inside text-gray-600">
                    {course.careers.map((career, index) => (
                      <li key={index}>{career}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
