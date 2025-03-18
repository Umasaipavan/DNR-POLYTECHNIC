
import { BriefcaseIcon, ClipboardList, Calendar, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const openPositions = [
  {
    id: 1,
    title: "Assistant Professor - Computer Science",
    department: "Computer Science & Engineering",
    qualifications: "M.Tech/Ph.D. in Computer Science with minimum 2 years teaching experience",
    responsibilities: "Teaching diploma courses, lab supervision, student mentoring, and curriculum development",
    lastDate: "May 30, 2024",
    experience: "2-5 years",
    icon: GraduationCap
  },
  {
    id: 2,
    title: "Workshop Instructor - Mechanical Engineering",
    department: "Mechanical Engineering",
    qualifications: "Diploma/B.Tech in Mechanical Engineering with workshop experience",
    responsibilities: "Workshop management, practical training, tool maintenance, and student guidance",
    lastDate: "June 15, 2024",
    experience: "3+ years",
    icon: BriefcaseIcon
  },
  {
    id: 3,
    title: "Lab Technician - Electronics Lab",
    department: "Electronics & Communication Engineering",
    qualifications: "Diploma in ECE with knowledge of electronic equipment and instruments",
    responsibilities: "Lab setup, equipment maintenance, assisting faculty during practical sessions",
    lastDate: "May 25, 2024",
    experience: "1-3 years",
    icon: ClipboardList
  }
];

const FacultyRecruitment = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    qualification: "",
    experience: "",
    resume: null,
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would handle form submission here
    console.log("Form submitted:", formState);
    alert("Application submitted successfully!");
    // Reset form
    setFormState({
      name: "",
      email: "",
      phone: "",
      position: "",
      qualification: "",
      experience: "",
      resume: null,
      message: ""
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Faculty Recruitment" 
        description="Join our team of dedicated educators and staff"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Current Openings</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {openPositions.map((position) => (
              <Card key={position.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center space-x-4">
                  <position.icon className="h-6 w-6 text-primary" />
                  <CardTitle className="text-lg">{position.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium">Department</h4>
                      <p className="text-gray-600">{position.department}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Qualifications</h4>
                      <p className="text-gray-600">{position.qualifications}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Responsibilities</h4>
                      <p className="text-gray-600">{position.responsibilities}</p>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-1" /> 
                        Last Date: {position.lastDate}
                      </span>
                      <Button size="sm">Apply Now</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold text-primary mb-6">Application Form</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="position">Position Applied For</Label>
                <select
                  id="position"
                  name="position"
                  value={formState.position}
                  onChange={handleChange}
                  className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select Position</option>
                  {openPositions.map(position => (
                    <option key={position.id} value={position.title}>
                      {position.title}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="qualification">Highest Qualification</Label>
                <Input
                  id="qualification"
                  name="qualification"
                  value={formState.qualification}
                  onChange={handleChange}
                  placeholder="E.g., M.Tech in Computer Science"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience</Label>
                <Input
                  id="experience"
                  name="experience"
                  value={formState.experience}
                  onChange={handleChange}
                  placeholder="E.g., 3 years"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="resume">Upload Resume (PDF)</Label>
                <Input
                  id="resume"
                  name="resume"
                  type="file"
                  accept=".pdf"
                  onChange={() => {}}
                  required
                />
                <p className="text-xs text-gray-500">Maximum file size: 2MB</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Cover Letter / Additional Information</Label>
              <Textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell us about yourself and why you're interested in this position"
                rows={5}
              />
            </div>
            
            <div className="flex justify-end">
              <Button type="submit" className="w-full md:w-auto">
                Submit Application
              </Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default FacultyRecruitment;
