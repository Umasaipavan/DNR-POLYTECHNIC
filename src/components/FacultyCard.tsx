
import React, { useState } from 'react';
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
        {/* Front of the Card (Image Only) */}
        <div className="faculty-card-front">
          <div className="faculty-card-content">
            <div className="faculty-card-image w-full h-full">
              <img 
                src={faculty.imageUrl} 
                alt={faculty.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <button 
              className="flip-button"
              onClick={handleFlip}
              aria-label="Flip card"
            >
              <Repeat className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Back of the Card (Details) */}
        <div className="faculty-card-back">
          <div className="faculty-card-content p-6">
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
            
            <button 
              className="flip-button ml-auto"
              onClick={handleFlip}
              aria-label="Flip card back"
            >
              <Repeat className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyCard;
