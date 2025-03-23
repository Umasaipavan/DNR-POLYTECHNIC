
import { 
  GraduationCap, 
  BookOpen, 
  Clock, 
  Award,
  Mail,
  Phone
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardHeader 
} from '@/components/ui/card';
import { 
  Avatar, 
  AvatarFallback, 
  AvatarImage 
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface FacultyMember {
  id: number;
  name: string;
  title: string;
  department: string;
  subjects: string[];
  experience: string;
  education: string;
  achievements: string[];
  email: string;
  phone: string;
  imageUrl: string;
}

const FacultyCard = ({ faculty }: { faculty: FacultyMember }) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };
  
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 opacity-0 animate-fade-in">
      <CardHeader className="flex flex-row items-center gap-4 p-6">
        <Avatar className="w-24 h-24 border-2 border-primary transition-all duration-300 hover:scale-105">
          <AvatarImage src={faculty.imageUrl} alt={faculty.name} />
          <AvatarFallback className="text-xl font-bold bg-primary text-primary-foreground">
            {getInitials(faculty.name)}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <h3 className="text-xl font-bold">{faculty.name}</h3>
          <p className="text-primary font-semibold">{faculty.title}</p>
          <p className="text-sm text-gray-500">{faculty.department}</p>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 pt-0 grid gap-4">
        <div className="flex items-start gap-2">
          <GraduationCap className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <h4 className="font-semibold text-sm">Education</h4>
            <p className="text-sm text-gray-600">{faculty.education}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-2">
          <BookOpen className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <h4 className="font-semibold text-sm">Subjects</h4>
            <div className="flex flex-wrap gap-1 mt-1">
              {faculty.subjects.map((subject, idx) => (
                <span 
                  key={idx}
                  className="inline-block text-xs py-1 px-2 bg-primary/10 text-primary rounded-full transition-transform hover:scale-105"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex items-start gap-2">
          <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <h4 className="font-semibold text-sm">Experience</h4>
            <p className="text-sm text-gray-600">{faculty.experience}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-2">
          <Award className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <h4 className="font-semibold text-sm">Achievements</h4>
            <ul className="list-disc list-inside text-sm text-gray-600">
              {faculty.achievements.map((achievement, idx) => (
                <li key={idx} className="transition-all duration-200 hover:translate-x-1">{achievement}</li>
              ))}
            </ul>
          </div>
        </div>
        
        <Separator className="my-2" />
        
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="flex items-center gap-1">
            <Mail className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{faculty.email}</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{faculty.phone}</span>
          </div>
          <Button variant="outline" size="sm" className="mt-2 w-full">
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default FacultyCard;
