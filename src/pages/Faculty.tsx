
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import FacultyCard from '@/components/FacultyCard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

// Faculty data
const facultyMembers = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    title: "Associate Professor",
    department: "Computer Science Engineering",
    subjects: ["Data Structures", "Algorithms", "Machine Learning"],
    experience: "12 years of teaching and 5 years in industry",
    education: "Ph.D. in Computer Science from IIT Delhi",
    achievements: ["Best Teacher Award 2022", "Published 15 research papers"],
    email: "rajesh.kumar@dnrpoly.edu",
    phone: "+91 98765 43210",
    imageUrl: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    title: "Professor & HOD",
    department: "Electronics Engineering",
    subjects: ["VLSI Design", "Digital Electronics", "Microprocessors"],
    experience: "15 years of teaching experience",
    education: "Ph.D. in Electronics from NIT Trichy",
    achievements: ["IEEE Senior Member", "Patent holder for embedded system design"],
    email: "priya.sharma@dnrpoly.edu",
    phone: "+91 98765 43211",
    imageUrl: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    id: 3,
    name: "Prof. Amit Patel",
    title: "Assistant Professor",
    department: "Mechanical Engineering",
    subjects: ["Thermodynamics", "Fluid Mechanics", "Machine Design"],
    experience: "8 years of teaching and 3 years in automotive industry",
    education: "M.Tech in Mechanical Engineering from IIT Bombay",
    achievements: ["Best Innovation Award 2021", "SAE Member"],
    email: "amit.patel@dnrpoly.edu",
    phone: "+91 98765 43212",
    imageUrl: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    id: 4,
    name: "Dr. Meena Gupta",
    title: "Professor",
    department: "Civil Engineering",
    subjects: ["Structural Engineering", "Concrete Technology", "Environmental Engineering"],
    experience: "18 years in academia and consultancy",
    education: "Ph.D. in Structural Engineering from IISc Bangalore",
    achievements: ["Authored textbook on Concrete Structures", "Consultant for 3 government projects"],
    email: "meena.gupta@dnrpoly.edu",
    phone: "+91 98765 43213",
    imageUrl: "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    id: 5,
    name: "Dr. Suresh Menon",
    title: "Associate Professor",
    department: "Electrical Engineering",
    subjects: ["Power Systems", "Electrical Machines", "Control Systems"],
    experience: "10 years of teaching and research",
    education: "Ph.D. in Electrical Engineering from Anna University",
    achievements: ["ISTE Best Paper Award", "Member of Power Engineering Society"],
    email: "suresh.menon@dnrpoly.edu",
    phone: "+91 98765 43214",
    imageUrl: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    id: 6,
    name: "Prof. Neha Reddy",
    title: "Assistant Professor",
    department: "Computer Science Engineering",
    subjects: ["Web Development", "Database Management", "Software Engineering"],
    experience: "6 years in teaching and 4 years in software industry",
    education: "M.Tech in Computer Applications from NIT Warangal",
    achievements: ["Microsoft Certified Trainer", "Developed ERP for the institute"],
    email: "neha.reddy@dnrpoly.edu",
    phone: "+91 98765 43215",
    imageUrl: "https://randomuser.me/api/portraits/women/6.jpg"
  },
  {
    id: 7,
    name: "Dr. Arjun Singh",
    title: "Professor",
    department: "Mechanical Engineering",
    subjects: ["Manufacturing Processes", "CAD/CAM", "Robotics"],
    experience: "14 years in academia and 7 years in industry",
    education: "Ph.D. in Manufacturing Engineering from IIT Madras",
    achievements: ["Fellow of Institution of Engineers", "Industry-Academia Partnership Award"],
    email: "arjun.singh@dnrpoly.edu",
    phone: "+91 98765 43216",
    imageUrl: "https://randomuser.me/api/portraits/men/7.jpg"
  },
  {
    id: 8,
    name: "Prof. Leela Krishnan",
    title: "Assistant Professor",
    department: "Electronics Engineering",
    subjects: ["Embedded Systems", "IoT", "Signal Processing"],
    experience: "5 years in teaching and 3 years in R&D",
    education: "M.E. in Embedded Systems from PSG Tech",
    achievements: ["Best Project Guide 2022", "3 patents filed"],
    email: "leela.krishnan@dnrpoly.edu",
    phone: "+91 98765 43217",
    imageUrl: "https://randomuser.me/api/portraits/women/8.jpg"
  },
  {
    id: 9,
    name: "Dr. Manoj Verma",
    title: "Associate Professor",
    department: "Civil Engineering",
    subjects: ["Geotechnical Engineering", "Surveying", "Transportation Engineering"],
    experience: "11 years of teaching and consultancy",
    education: "Ph.D. in Geotechnical Engineering from VJTI Mumbai",
    achievements: ["Outstanding Teacher Award 2021", "Member of Highway Research Board"],
    email: "manoj.verma@dnrpoly.edu",
    phone: "+91 98765 43218",
    imageUrl: "https://randomuser.me/api/portraits/men/9.jpg"
  },
  {
    id: 10,
    name: "Prof. Kavita Nair",
    title: "Assistant Professor",
    department: "Electrical Engineering",
    subjects: ["Renewable Energy Systems", "Power Electronics", "Electrical Measurements"],
    experience: "7 years in academia and 2 years in power sector",
    education: "M.Tech in Power Electronics from NIT Calicut",
    achievements: ["Energy Conservation Award", "IEEE Power Electronics Society Member"],
    email: "kavita.nair@dnrpoly.edu",
    phone: "+91 98765 43219",
    imageUrl: "https://randomuser.me/api/portraits/women/10.jpg"
  },
  {
    id: 11,
    name: "Dr. Venkat Raman",
    title: "Professor",
    department: "Computer Science Engineering",
    subjects: ["Artificial Intelligence", "Deep Learning", "Computer Vision"],
    experience: "16 years in research and education",
    education: "Ph.D. in AI from Georgia Tech, USA",
    achievements: ["NASSCOM Innovation Award", "Google Research Collaboration"],
    email: "venkat.raman@dnrpoly.edu",
    phone: "+91 98765 43220",
    imageUrl: "https://randomuser.me/api/portraits/men/11.jpg"
  },
  {
    id: 12,
    name: "Prof. Ananya Das",
    title: "Assistant Professor",
    department: "Electronics Engineering",
    subjects: ["Communication Systems", "Antenna Theory", "5G Technologies"],
    experience: "6 years in teaching and 3 years in telecom industry",
    education: "M.Tech in Communication Engineering from IIT Kharagpur",
    achievements: ["Young Engineer Award", "Technical consultant for telecom project"],
    email: "ananya.das@dnrpoly.edu",
    phone: "+91 98765 43221",
    imageUrl: "https://randomuser.me/api/portraits/women/12.jpg"
  },
  {
    id: 13,
    name: "Dr. Prakash Joshi",
    title: "Associate Professor",
    department: "Mechanical Engineering",
    subjects: ["Heat Transfer", "Refrigeration & Air-Conditioning", "Automobile Engineering"],
    experience: "12 years of teaching and industrial consultancy",
    education: "Ph.D. in Thermal Engineering from Delhi College of Engineering",
    achievements: ["ASHRAE Member", "Developed low-cost cooling solution for rural areas"],
    email: "prakash.joshi@dnrpoly.edu",
    phone: "+91 98765 43222",
    imageUrl: "https://randomuser.me/api/portraits/men/13.jpg"
  },
  {
    id: 14,
    name: "Dr. Sunita Rao",
    title: "Professor",
    department: "Civil Engineering",
    subjects: ["Water Resources", "Hydraulics", "Dam Engineering"],
    experience: "19 years in academia and water resource projects",
    education: "Ph.D. in Water Resources from IIT Roorkee",
    achievements: ["Water Conservation Excellence Award", "Consultant for 2 dam projects"],
    email: "sunita.rao@dnrpoly.edu",
    phone: "+91 98765 43223",
    imageUrl: "https://randomuser.me/api/portraits/women/14.jpg"
  },
  {
    id: 15,
    name: "Prof. Rakesh Tiwari",
    title: "Assistant Professor",
    department: "Electrical Engineering",
    subjects: ["Smart Grid", "High Voltage Engineering", "Electrical Drives"],
    experience: "8 years in teaching and power sector",
    education: "M.Tech in Power Systems from MNIT Jaipur",
    achievements: ["Smart Grid Forum Member", "Published 5 papers in international journals"],
    email: "rakesh.tiwari@dnrpoly.edu",
    phone: "+91 98765 43224",
    imageUrl: "https://randomuser.me/api/portraits/men/15.jpg"
  },
  {
    id: 16,
    name: "Dr. Lakshmi Narayan",
    title: "Professor",
    department: "Computer Science Engineering",
    subjects: ["Cybersecurity", "Network Security", "Blockchain Technology"],
    experience: "15 years in academia and 5 years in IT security",
    education: "Ph.D. in Information Security from IIT Kanpur",
    achievements: ["ISACA Certified", "Security consultant for banking applications"],
    email: "lakshmi.narayan@dnrpoly.edu",
    phone: "+91 98765 43225",
    imageUrl: "https://randomuser.me/api/portraits/women/16.jpg"
  },
  {
    id: 17,
    name: "Prof. Sanjay Malhotra",
    title: "Associate Professor",
    department: "Electronics Engineering",
    subjects: ["Analog Circuits", "Semiconductor Devices", "MEMS"],
    experience: "11 years in teaching and 4 years in semiconductor industry",
    education: "M.Tech in Microelectronics from IIT Bombay",
    achievements: ["VLSI Design Award", "Guest lecturer at multiple institutes"],
    email: "sanjay.malhotra@dnrpoly.edu",
    phone: "+91 98765 43226",
    imageUrl: "https://randomuser.me/api/portraits/men/17.jpg"
  },
  {
    id: 18,
    name: "Dr. Maya Chandran",
    title: "Professor",
    department: "Mechanical Engineering",
    subjects: ["Materials Science", "Nanotechnology", "Composite Materials"],
    experience: "17 years in research and teaching",
    education: "Ph.D. in Materials Science from University of Michigan, USA",
    achievements: ["Fellow of Materials Research Society", "Holder of 2 international patents"],
    email: "maya.chandran@dnrpoly.edu",
    phone: "+91 98765 43227",
    imageUrl: "https://randomuser.me/api/portraits/women/18.jpg"
  },
  {
    id: 19,
    name: "Prof. Dinesh Kumar",
    title: "Assistant Professor",
    department: "Civil Engineering",
    subjects: ["Construction Management", "Remote Sensing", "GIS Applications"],
    experience: "6 years in teaching and 5 years in construction projects",
    education: "M.Tech in Construction Technology from NIT Surathkal",
    achievements: ["PMI Certified", "Smart City Project Coordinator"],
    email: "dinesh.kumar@dnrpoly.edu",
    phone: "+91 98765 43228",
    imageUrl: "https://randomuser.me/api/portraits/men/19.jpg"
  },
  {
    id: 20,
    name: "Dr. Indira Bose",
    title: "Professor & Dean of Research",
    department: "Electrical Engineering",
    subjects: ["Power Quality", "Energy Management", "Electric Vehicles"],
    experience: "20 years in power systems research and education",
    education: "Ph.D. in Power Systems from IIT Delhi",
    achievements: ["Lifetime Achievement Award in Engineering Education", "Published 30+ research papers"],
    email: "indira.bose@dnrpoly.edu",
    phone: "+91 98765 43229",
    imageUrl: "https://randomuser.me/api/portraits/women/20.jpg"
  }
];

// Departments for filtering
const departments = [
  "All Departments",
  "Computer Science Engineering",
  "Electronics Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering"
];

const Faculty = () => {
  const [activeTab, setActiveTab] = useState("All Departments");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter faculty based on department and search query
  const filteredFaculty = facultyMembers.filter(faculty => {
    const matchesDepartment = activeTab === "All Departments" || faculty.department === activeTab;
    const matchesSearch = faculty.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faculty.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDepartment && matchesSearch;
  });
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Our Faculty" 
        description="Meet our dedicated team of experienced educators and professionals"
      />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Search and filter controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <Tabs defaultValue="All Departments" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-white h-auto flex flex-wrap py-1">
              {departments.map((dept) => (
                <TabsTrigger 
                  key={dept} 
                  value={dept}
                  className="data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  {dept}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full md:w-64 bg-white"
            />
          </div>
        </div>
        
        {/* Faculty cards grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {filteredFaculty.map((faculty) => (
            <div key={faculty.id} className="perspective-2000 transform-preserve-3d h-[400px] transition-all duration-300 hover:-translate-y-1">
              <FacultyCard faculty={faculty} />
            </div>
          ))}
        </div>
        
        {/* No results message */}
        {filteredFaculty.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-700 mb-2">No faculty members found</h3>
            <p className="text-gray-500">Try changing your filters or search query</p>
          </div>
        )}

        {/* CSS Styles for Card Flipping */}
        <style jsx>{`
          :root {
            --card-background: rgba(255, 255, 255, 0.9);
            --card-border: rgba(0, 0, 0, 0.1);
            --card-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          }

          .perspective-2000 {
            perspective: 2000px;
          }

          .transform-preserve-3d {
            transform-style: preserve-3d;
          }

          .faculty-card {
            position: relative;
            width: 100%;
            height: 100%;
            border-radius: 1rem;
            overflow: hidden;
            transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.3s ease-in-out;
            background: var(--card-background);
            border: 1px solid var(--card-border);
            box-shadow: var(--card-shadow);
          }

          .faculty-card:hover {
            transform: scale(1.02);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          }

          .faculty-card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            text-align: center;
            transition: transform 0.8s cubic-bezier(0.4, 0.2, 0.2, 1);
            transform-style: preserve-3d;
          }

          .faculty-card.flipped .faculty-card-inner {
            transform: rotateY(180deg);
          }

          .faculty-card-front,
          .faculty-card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            -webkit-backface-visibility: hidden;
            backface-visibility: hidden;
            border-radius: 1rem;
            background: white;
          }

          .faculty-card-back {
            transform: rotateY(180deg);
          }

          .flip-button {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-left: auto;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            background: rgba(var(--primary), 0.1);
            color: hsl(var(--primary));
            transition: transform 0.3s ease-in-out, background 0.3s;
            font-size: 0.875rem;
          }

          .flip-button:hover {
            background: rgba(var(--primary), 0.2);
            transform: scale(1.05);
          }
        `}</style>
      </div>
    </div>
  );
};

export default Faculty;
