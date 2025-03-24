
import { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Clock, 
  Award,
  Mail,
  Phone,
  Repeat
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
  const [isHovered, setIsHovered] = useState(false);
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };
  
  const handleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(!isFlipped);
  };
  
  return (
    <div 
      className={`faculty-card ${isFlipped ? 'flipped' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="faculty-card-inner">
        {/* Front of the Card (Image and Basic Info) */}
        <div className="faculty-card-front">
          <Card className="h-full border-0 shadow-none">
            <CardHeader className="flex flex-row items-center gap-4 p-6">
              <Avatar className={`w-24 h-24 border-2 border-primary transition-all duration-300 hover:scale-105 ${isHovered ? 'avatar-pulse' : ''}`}>
                <AvatarImage src={faculty.imageUrl} alt={faculty.name} />
                <AvatarFallback className="text-xl font-bold bg-primary text-primary-foreground">
                  {getInitials(faculty.name)}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h3 className="text-xl font-bold animate-fade-in">{faculty.name}</h3>
                <p className="text-primary font-semibold animate-fade-in delay-100">{faculty.title}</p>
                <p className="text-sm text-gray-500 animate-fade-in delay-200">{faculty.department}</p>
              </div>
            </CardHeader>
            
            <CardContent className="p-6 pt-0">
              <div className="flex items-center gap-2 mb-4 animate-fade-in delay-300">
                <GraduationCap className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm">Education</h4>
                  <p className="text-sm text-gray-600 truncate">{faculty.education}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-6">
                {faculty.subjects.slice(0, 2).map((subject, idx) => (
                  <span 
                    key={idx}
                    className="inline-block text-xs py-1 px-2 bg-primary/10 text-primary rounded-full animate-fade-in"
                    style={{ animationDelay: `${400 + idx * 100}ms` }}
                  >
                    {subject}
                  </span>
                ))}
                {faculty.subjects.length > 2 && (
                  <span className="inline-block text-xs py-1 px-2 bg-gray-100 text-gray-600 rounded-full animate-fade-in" style={{ animationDelay: '600ms' }}>
                    +{faculty.subjects.length - 2} more
                  </span>
                )}
              </div>
              
              <button 
                className="flip-button"
                onClick={handleFlip}
                aria-label="Flip card"
              >
                <Repeat className="w-5 h-5" />
                <span className="ml-1">View Details</span>
              </button>
            </CardContent>
          </Card>
        </div>

        {/* Back of the Card (Detailed Info) */}
        <div className="faculty-card-back">
          <Card className="h-full border-0 shadow-none overflow-y-auto">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4 animate-fade-in">{faculty.name}</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-2 animate-fade-in" style={{ animationDelay: '100ms' }}>
                  <GraduationCap className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">Education</h4>
                    <p className="text-sm text-gray-600">{faculty.education}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 animate-fade-in" style={{ animationDelay: '200ms' }}>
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
                
                <div className="flex items-start gap-2 animate-fade-in" style={{ animationDelay: '300ms' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">Experience</h4>
                    <p className="text-sm text-gray-600">{faculty.experience}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 animate-fade-in" style={{ animationDelay: '400ms' }}>
                  <Award className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">Achievements</h4>
                    <ul className="list-disc list-inside text-sm text-gray-600">
                      {faculty.achievements.map((achievement, idx) => (
                        <li key={idx} className="animate-fade-in" style={{ animationDelay: `${500 + idx * 100}ms` }}>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="space-y-2 animate-fade-in" style={{ animationDelay: '700ms' }}>
                <div className="flex items-center gap-1 hover:text-primary transition-colors duration-200">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{faculty.email}</span>
                </div>
                <div className="flex items-center gap-1 hover:text-primary transition-colors duration-200">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{faculty.phone}</span>
                </div>
              </div>
              
              <button 
                className="flip-button mt-4 animate-fade-in" 
                style={{ animationDelay: '800ms' }}
                onClick={handleFlip}
                aria-label="Flip card back"
              >
                <Repeat className="w-5 h-5" />
                <span className="ml-1">Show Less</span>
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FacultyCard;
