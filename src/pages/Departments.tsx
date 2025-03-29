
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, BookOpen, BriefcaseIcon } from 'lucide-react';

const departments = [
  {
    name: "Computer Science Engineering",
    hod: "Dr. Ramesh Kumar",
    students: 240,
    courses: [
      "Diploma in Computer Engineering",
      "Advanced Diploma in Web Technologies"
    ],
    facilities: [
      "Advanced Computer Labs",
      "IoT Lab",
      "Software Development Center"
    ],
    icon: GraduationCap
  },
  {
    name: "Mechanical Engineering",
    hod: "Dr. Suresh Patel",
    students: 180,
    courses: [
      "Diploma in Mechanical Engineering",
      "Advanced Diploma in CAD/CAM"
    ],
    facilities: [
      "Machine Shop",
      "AutoCAD Lab",
      "Strength of Materials Lab"
    ],
    icon: BriefcaseIcon
  },
  {
    name: "Electronics Engineering",
    hod: "Dr. Priya Sharma",
    students: 160,
    courses: [
      "Diploma in Electronics Engineering",
      "Advanced Diploma in VLSI Design"
    ],
    facilities: [
      "Electronics Lab",
      "Digital Logic Lab",
      "PCB Design Center"
    ],
    icon: BookOpen
  },
  {
    name: "Civil Engineering",
    hod: "Dr. Rahul Verma",
    students: 150,
    courses: [
      "Diploma in Civil Engineering",
      "Advanced Diploma in Structural Engineering"
    ],
    facilities: [
      "Surveying Lab",
      "Material Testing Lab",
      "CAD Center for Civil Engineering"
    ],
    icon: BriefcaseIcon
  },
  {
    name: "Electrical Engineering",
    hod: "Dr. Meena Gupta",
    students: 170,
    courses: [
      "Diploma in Electrical Engineering",
      "Advanced Diploma in Power Systems"
    ],
    facilities: [
      "Electrical Machines Lab",
      "Power Systems Lab",
      "Electrical Measurements Lab"
    ],
    icon: BookOpen
  },
  {
    name: "Information Technology",
    hod: "Dr. Amit Singh",
    students: 200,
    courses: [
      "Diploma in Information Technology",
      "Advanced Diploma in Data Science"
    ],
    facilities: [
      "Network Lab",
      "Database Systems Lab",
      "Software Testing Lab"
    ],
    icon: GraduationCap
  }
];

const Departments = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <PageHeader 
          title="Academic Departments" 
          description="Explore our diverse range of technical departments and specialized programs"
        />
        
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <dept.icon className="h-6 w-6 text-primary" />
                    {dept.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <Users className="h-4 w-4" />
                        <span>Head of Department: {dept.hod}</span>
                      </div>
                      <p className="text-sm text-gray-500">
                        Current Students: {dept.students}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Courses Offered:</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600">
                        {dept.courses.map((course, idx) => (
                          <li key={idx}>{course}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Facilities:</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600">
                        {dept.facilities.map((facility, idx) => (
                          <li key={idx}>{facility}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button className="w-full" variant="outline">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Departments;
