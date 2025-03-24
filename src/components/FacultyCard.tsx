
import { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Clock, 
  Award,
  Mail,
  Phone,
  Repeat,
  ChevronRight
} from 'lucide-react';
import { 
  Card, 
  CardContent,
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
  const [isFlipped, setIsFlipped] = useState(false);
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };
  
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };
  
  return (
    <div className={`faculty-card ${isFlipped ? 'flipped' : ''}`}>
      <div className="faculty-card-inner">
        {/* Front of the Card (Image and Basic Info) */}
        <div className="faculty-card-front">
          <Card className="h-full border-0 shadow-none overflow-hidden">
            <CardContent className="p-0 h-full">
              <div className="relative h-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                <img 
                  src={faculty.imageUrl} 
                  alt={faculty.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
                  <h3 className="text-xl font-bold mb-1">{faculty.name}</h3>
                  <p className="text-white/90 font-medium">{faculty.title}</p>
                  <p className="text-white/80 text-sm">{faculty.department}</p>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleFlip}
                    className="mt-4 bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm group"
                  >
                    View Details
                    <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Back of the Card (Detailed Info) */}
        <div className="faculty-card-back">
          <Card className="h-full border-0 shadow-none overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <Avatar className="w-16 h-16 border-2 border-primary">
                  <AvatarImage src={faculty.imageUrl} alt={faculty.name} />
                  <AvatarFallback className="bg-primary text-white">
                    {getInitials(faculty.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold">{faculty.name}</h3>
                  <p className="text-primary font-medium">{faculty.title}</p>
                  <p className="text-sm text-gray-500">{faculty.department}</p>
                </div>
              </div>
              
              <div className="space-y-4 mb-6">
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
                          className="inline-block text-xs py-1 px-2 bg-primary/10 text-primary rounded-full"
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
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{faculty.email}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{faculty.phone}</span>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleFlip}
                className="ml-auto flex items-center"
              >
                <Repeat className="mr-1 h-4 w-4" />
                Back to Photo
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FacultyCard;
