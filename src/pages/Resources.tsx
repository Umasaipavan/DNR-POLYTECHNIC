
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download, Book, FileSpreadsheet } from 'lucide-react';
import { Button } from '@/components/ui/button';

const resources = [
  {
    title: "Academic Calendar 2024",
    description: "Complete academic schedule including examination dates",
    type: "PDF",
    size: "1.2 MB",
    icon: FileText,
    downloadUrl: "#"
  },
  {
    title: "Course Syllabus",
    description: "Detailed syllabus for all diploma programs",
    type: "PDF",
    size: "2.5 MB",
    icon: Book,
    downloadUrl: "#"
  },
  {
    title: "Fee Structure 2024",
    description: "Detailed fee structure for all courses",
    type: "Excel",
    size: "500 KB",
    icon: FileSpreadsheet,
    downloadUrl: "#"
  }
];

const Resources = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Resources" 
        description="Download important documents and forms"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <resource.icon className="h-5 w-5 text-primary" />
                  {resource.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Type: {resource.type}</span>
                  <span>Size: {resource.size}</span>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;
