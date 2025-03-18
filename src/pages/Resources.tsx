
import { FileText, FilePdf, Download, Book, Calendar, FileIcon } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const resourceData = {
  brochures: [
    {
      id: 1,
      title: "College Brochure 2024",
      description: "Complete overview of our college, courses, facilities, and admission process",
      fileName: "DNR_College_Brochure_2024.pdf",
      fileSize: "3.2 MB",
      icon: FileText
    },
    {
      id: 2,
      title: "Admission Guidelines",
      description: "Step-by-step guide for the admission process with eligibility criteria",
      fileName: "Admission_Guidelines_2024.pdf",
      fileSize: "1.8 MB",
      icon: FileText
    }
  ],
  syllabus: [
    {
      id: 1,
      title: "Computer Science Engineering",
      description: "Detailed syllabus for all semesters of Diploma in Computer Science Engineering",
      fileName: "CSE_Diploma_Syllabus.pdf",
      fileSize: "2.5 MB",
      icon: Book
    },
    {
      id: 2,
      title: "Mechanical Engineering",
      description: "Detailed syllabus for all semesters of Diploma in Mechanical Engineering",
      fileName: "Mechanical_Diploma_Syllabus.pdf",
      fileSize: "2.7 MB",
      icon: Book
    },
    {
      id: 3,
      title: "Electronics & Communication",
      description: "Detailed syllabus for all semesters of Diploma in Electronics & Communication",
      fileName: "ECE_Diploma_Syllabus.pdf",
      fileSize: "2.4 MB",
      icon: Book
    }
  ],
  forms: [
    {
      id: 1,
      title: "Admission Application Form",
      description: "Application form for new admissions to diploma programs",
      fileName: "Admission_Form_2024.pdf",
      fileSize: "850 KB",
      icon: FilePdf
    },
    {
      id: 2,
      title: "Scholarship Application Form",
      description: "Application form for various scholarship schemes available",
      fileName: "Scholarship_Form.pdf",
      fileSize: "750 KB",
      icon: FilePdf
    },
    {
      id: 3,
      title: "Hostel Accommodation Form",
      description: "Application form for hostel accommodation",
      fileName: "Hostel_Application.pdf",
      fileSize: "620 KB",
      icon: FilePdf
    }
  ],
  academicCalendar: [
    {
      id: 1,
      title: "Academic Calendar 2023-24",
      description: "Detailed academic calendar with important dates, events, and exam schedules",
      fileName: "Academic_Calendar_2023_24.pdf",
      fileSize: "1.2 MB",
      icon: Calendar
    }
  ]
};

const ResourceCard = ({ resource }: { resource: any }) => (
  <Card className="hover:shadow-md transition-shadow">
    <CardHeader className="flex flex-row items-center space-x-4">
      <resource.icon className="h-6 w-6 text-primary" />
      <CardTitle className="text-lg">{resource.title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-600 mb-4">{resource.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">{resource.fileSize}</span>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" />
          Download
        </Button>
      </div>
    </CardContent>
  </Card>
);

const Resources = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Downloadable Resources" 
        description="Access brochures, forms, syllabi, and other important documents"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">College Brochures</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {resourceData.brochures.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Course Syllabus</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {resourceData.syllabus.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </section>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-primary mb-6">Application Forms</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {resourceData.forms.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Academic Calendar</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {resourceData.academicCalendar.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Resources;
