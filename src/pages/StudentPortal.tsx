
import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  PlusCircle, 
  Edit2, 
  User, 
  BookOpen, 
  Calendar, 
  Clock, 
  ArrowUp, 
  ArrowDown,
  Filter,
  Search,
  Bell,
  ChevronRight,
  MoreHorizontal,
  Download,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  XCircle,
  Trophy
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle, 
  CardFooter 
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectGroup, 
  SelectItem, 
  SelectLabel, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Sample data
const studentInfo = {
  id: 'DNRP-2023-0117',
  name: 'Rohit Kumar',
  class: 'Computer Science - 3rd Year',
  photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
  email: 'rohit.kumar@dnrpoly.edu',
  phone: '+91 9876543210',
  attendance: 87,
  rank: 5,
  totalStudents: 120
};

const scoreData = [
  { month: 'Jan', score: 75, average: 65 },
  { month: 'Feb', score: 82, average: 68 },
  { month: 'Mar', score: 78, average: 70 },
  { month: 'Apr', score: 85, average: 72 },
  { month: 'May', score: 88, average: 73 },
  { month: 'Jun', score: 92, average: 75 },
];

const attendanceData = [
  { month: 'Jan', attendance: 92 },
  { month: 'Feb', attendance: 89 },
  { month: 'Mar', attendance: 95 },
  { month: 'Apr', attendance: 87 },
  { month: 'May', attendance: 91 },
  { month: 'Jun', attendance: 94 },
];

const subjectData = [
  { subject: 'Programming', score: 85, fullMark: 100 },
  { subject: 'Database', score: 78, fullMark: 100 },
  { subject: 'Networking', score: 92, fullMark: 100 },
  { subject: 'Web Dev', score: 88, fullMark: 100 },
  { subject: 'Systems', score: 76, fullMark: 100 },
];

const coursePerformance = [
  { name: 'Assignments', value: 87 },
  { name: 'Projects', value: 92 },
  { name: 'Quizzes', value: 75 },
  { name: 'Participation', value: 80 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const subjects = [
  { 
    id: 1, 
    name: 'Database Management Systems', 
    code: 'CS301', 
    credits: 4, 
    instructor: 'Dr. Patel',
    scores: [
      { test: 'Mid-term', score: 78, maxScore: 100, date: '2023-09-15' },
      { test: 'Project', score: 92, maxScore: 100, date: '2023-10-20' },
      { test: 'Final', score: 85, maxScore: 100, date: '2023-11-25' }
    ],
    grade: 'A',
    status: 'Completed'
  },
  { 
    id: 2, 
    name: 'Data Structures & Algorithms', 
    code: 'CS302', 
    credits: 4, 
    instructor: 'Prof. Singh',
    scores: [
      { test: 'Mid-term', score: 72, maxScore: 100, date: '2023-09-17' },
      { test: 'Project', score: 88, maxScore: 100, date: '2023-10-22' },
      { test: 'Final', score: 81, maxScore: 100, date: '2023-11-27' }
    ],
    grade: 'A-',
    status: 'Completed'
  },
  { 
    id: 3, 
    name: 'Computer Networks', 
    code: 'CS303', 
    credits: 3, 
    instructor: 'Dr. Kumar',
    scores: [
      { test: 'Mid-term', score: 92, maxScore: 100, date: '2023-09-18' },
      { test: 'Project', score: 95, maxScore: 100, date: '2023-10-23' },
      { test: 'Final', score: 90, maxScore: 100, date: '2023-11-28' }
    ],
    grade: 'A+',
    status: 'Completed'
  },
  { 
    id: 4, 
    name: 'Operating Systems', 
    code: 'CS304', 
    credits: 3, 
    instructor: 'Prof. Sharma',
    scores: [
      { test: 'Mid-term', score: 67, maxScore: 100, date: '2023-09-19' },
      { test: 'Project', score: 76, maxScore: 100, date: '2023-10-24' },
      { test: 'Final', score: 72, maxScore: 100, date: '2023-11-29' }
    ],
    grade: 'B',
    status: 'Completed'
  },
  { 
    id: 5, 
    name: 'Web Development', 
    code: 'CS305', 
    credits: 3, 
    instructor: 'Dr. Gupta',
    scores: [
      { test: 'Mid-term', score: 88, maxScore: 100, date: '2023-09-20' },
      { test: 'Project', score: 94, maxScore: 100, date: '2023-10-25' },
      { test: 'Final', score: 91, maxScore: 100, date: '2023-11-30' }
    ],
    grade: 'A+',
    status: 'In Progress'
  }
];

const recentActivities = [
  { id: 1, activity: 'Assignment Submitted: Network Design Project', time: '2 hours ago', type: 'assignment' },
  { id: 2, activity: 'Quiz Completed: Database Fundamentals', time: '1 day ago', type: 'quiz' },
  { id: 3, activity: 'Grade Updated: Operating Systems', time: '2 days ago', type: 'grade' },
  { id: 4, activity: 'Course Enrolled: Advanced Web Development', time: '1 week ago', type: 'course' },
];

const notifications = [
  { id: 1, message: 'Upcoming exam: Database Final on 15th December', time: '2 hours ago', read: false },
  { id: 2, message: 'New assignment posted in Web Development', time: '1 day ago', read: false },
  { id: 3, message: 'Your project submission has been graded', time: '3 days ago', read: true },
];

const upcoming = [
  { id: 1, title: 'Database Final Exam', date: 'Dec 15, 2023', time: '10:00 AM', location: 'Hall A' },
  { id: 2, title: 'Web Development Project Submission', date: 'Dec 20, 2023', time: '11:59 PM', location: 'Online' },
  { id: 3, title: 'Student Council Meeting', date: 'Dec 22, 2023', time: '3:00 PM', location: 'Conference Room' },
];

const StudentPortal = () => {
  const { toast } = useToast();
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  
  const handleProfileEdit = () => {
    toast({
      title: "Profile Update",
      description: "Profile edit mode activated. Changes will be saved to the database.",
    });
  };
  
  const handleSubjectChange = (value: string) => {
    setSelectedSubject(value);
  };
  
  const handleAddScore = () => {
    toast({
      title: "Add New Score",
      description: "Form opened to add a new score. This will update the database.",
    });
  };
  
  const markAllAsRead = () => {
    toast({
      title: "Notifications",
      description: "All notifications marked as read.",
    });
    setShowNotifications(false);
  };
  
  const filteredSubjects = selectedSubject === 'all' 
    ? subjects 
    : subjects.filter(subject => subject.status === selectedSubject);
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Header with Student Info */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20 border-4 border-white/30 shadow-lg">
                  <AvatarImage src={studentInfo.photo} alt={studentInfo.name} />
                  <AvatarFallback>{studentInfo.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-bold">{studentInfo.name}</h1>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white/80 hover:text-white hover:bg-white/10 rounded-full" onClick={handleProfileEdit}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-blue-100 flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {studentInfo.class}
                  </p>
                  <p className="text-blue-100 text-sm flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    ID: {studentInfo.id}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4">
                <div className="bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Attendance</p>
                  <div className="flex items-end gap-1">
                    <p className="text-2xl font-bold">{studentInfo.attendance}%</p>
                    <span className="text-emerald-300 text-xs flex items-center pb-1">
                      <ArrowUp className="h-3 w-3" /> 3%
                    </span>
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Class Rank</p>
                  <div className="flex items-end gap-1">
                    <p className="text-2xl font-bold">{studentInfo.rank}/{studentInfo.totalStudents}</p>
                    <span className="text-emerald-300 text-xs flex items-center pb-1">
                      <ArrowUp className="h-3 w-3" /> 2
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="relative h-12 w-12 rounded-full bg-white/10 hover:bg-white/20"
                    onClick={() => setShowNotifications(!showNotifications)}
                  >
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </Button>
                  
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-xl z-50 overflow-hidden">
                      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                        <h3 className="font-bold">Notifications</h3>
                        <Button variant="ghost" size="sm" onClick={markAllAsRead}>Mark all as read</Button>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map(notification => (
                          <div 
                            key={notification.id} 
                            className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${!notification.read ? 'bg-blue-50/70' : ''}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`rounded-full p-2 ${!notification.read ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                <Bell className="h-4 w-4" />
                              </div>
                              <div>
                                <p className={`text-sm ${!notification.read ? 'font-medium' : ''}`}>{notification.message}</p>
                                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-3 text-center bg-gray-50">
                        <Button variant="ghost" size="sm" className="text-xs w-full">View all notifications</Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-white shadow-md border-none">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Current GPA</p>
                  <p className="text-xl font-bold">3.8/4.0</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-md border-none">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Credits Completed</p>
                  <p className="text-xl font-bold">72/120</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-md border-none">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Upcoming Exams</p>
                  <p className="text-xl font-bold">3</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-md border-none">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Achievements</p>
                  <p className="text-xl font-bold">12</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-white rounded-xl p-1 shadow-sm">
              <TabsTrigger value="overview" className="rounded-lg">Overview</TabsTrigger>
              <TabsTrigger value="subjects" className="rounded-lg">Subjects & Grades</TabsTrigger>
              <TabsTrigger value="performance" className="rounded-lg">Performance</TabsTrigger>
              <TabsTrigger value="activities" className="rounded-lg">Activities</TabsTrigger>
            </TabsList>
            
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                <div className="md:col-span-2 lg:col-span-3 space-y-6">
                  {/* Score Trends Card */}
                  <Card className="shadow-sm border-none">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Academic Performance</CardTitle>
                      <CardDescription>Your scores compared to class average</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={scoreData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="bg-white p-3 border border-gray-200 shadow-md rounded-lg">
                                  <p className="font-medium">{payload[0].payload.month}</p>
                                  <p className="text-blue-600 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-blue-600 inline-block"></span>
                                    Your Score: {payload[0].value}
                                  </p>
                                  <p className="text-gray-600 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-gray-500 inline-block"></span>
                                    Class Avg: {payload[1].value}
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }} />
                          <Line 
                            type="monotone" 
                            dataKey="score" 
                            stroke="#3b82f6" 
                            strokeWidth={3} 
                            dot={{ r: 6, fill: "#3b82f6", strokeWidth: 2, stroke: "#ffffff" }} 
                            activeDot={{ r: 8, fill: "#3b82f6", strokeWidth: 2, stroke: "#ffffff" }} 
                          />
                          <Line 
                            type="monotone" 
                            dataKey="average" 
                            stroke="#9ca3af" 
                            strokeWidth={2} 
                            dot={{ r: 4, fill: "#9ca3af", strokeWidth: 2, stroke: "#ffffff" }}
                            style={{ opacity: 0.7 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  
                  {/* Subject Performance */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="shadow-sm border-none">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">Subject Performance</CardTitle>
                        <CardDescription>Current term scores by subject</CardDescription>
                      </CardHeader>
                      <CardContent className="h-[270px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={subjectData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                            <XAxis type="number" domain={[0, 100]} />
                            <YAxis dataKey="subject" type="category" width={80} tick={{ fontSize: 12 }} />
                            <Tooltip 
                              content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                  return (
                                    <div className="bg-white p-3 border border-gray-200 shadow-md rounded-lg">
                                      <p className="font-medium">{payload[0].payload.subject}</p>
                                      <p className="text-gray-600">Score: {payload[0].value}/100</p>
                                    </div>
                                  );
                                }
                                return null;
                              }}
                            />
                            <Bar dataKey="score" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                              {subjectData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.score >= 80 ? '#10b981' : entry.score >= 70 ? '#3b82f6' : '#f59e0b'} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                    
                    <Card className="shadow-sm border-none">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">Attendance Trends</CardTitle>
                        <CardDescription>Monthly attendance percentage</CardDescription>
                      </CardHeader>
                      <CardContent className="h-[270px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={attendanceData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="month" />
                            <YAxis domain={[80, 100]} />
                            <Tooltip 
                              content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                  return (
                                    <div className="bg-white p-3 border border-gray-200 shadow-md rounded-lg">
                                      <p className="font-medium">{payload[0].payload.month}</p>
                                      <p className="text-teal-600">Attendance: {payload[0].value}%</p>
                                    </div>
                                  );
                                }
                                return null;
                              }}
                            />
                            <defs>
                              <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <Area 
                              type="monotone" 
                              dataKey="attendance" 
                              stroke="#10b981" 
                              fillOpacity={1} 
                              fill="url(#colorAttendance)" 
                              strokeWidth={3}
                              dot={{ r: 6, fill: "#10b981", strokeWidth: 2, stroke: "#ffffff" }}
                              activeDot={{ r: 8, fill: "#10b981", strokeWidth: 2, stroke: "#ffffff" }}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>
                
                {/* Right Sidebar */}
                <div className="space-y-6">
                  {/* Performance Distribution */}
                  <Card className="shadow-sm border-none">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Assessment Distribution</CardTitle>
                      <CardDescription>Performance by type</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={coursePerformance}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                          >
                            {coursePerformance.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip 
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white p-3 border border-gray-200 shadow-md rounded-lg">
                                    <p className="font-medium">{payload[0].payload.name}</p>
                                    <p className="text-gray-600">Score: {payload[0].value}%</p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <div className="w-full grid grid-cols-2 gap-2">
                        {coursePerformance.map((item, index) => (
                          <div key={item.name} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                            <span className="text-xs text-gray-700">{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </CardFooter>
                  </Card>
                  
                  {/* Upcoming */}
                  <Card className="shadow-sm border-none">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Upcoming Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {upcoming.map((event) => (
                          <div key={event.id} className="flex gap-4">
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex flex-col items-center justify-center text-center">
                              <span className="text-xs font-semibold">{event.date.split(',')[0]}</span>
                              <span className="text-sm font-bold">{event.date.split(' ')[0]}</span>
                            </div>
                            <div>
                              <p className="font-medium text-sm">{event.title}</p>
                              <p className="text-xs text-gray-500">{event.time} • {event.location}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="ghost" size="sm" className="w-full">View Calendar</Button>
                    </CardFooter>
                  </Card>
                  
                  {/* Recent Activities */}
                  <Card className="shadow-sm border-none">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Recent Activities</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {recentActivities.slice(0, 3).map((activity) => (
                          <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                            <div className={`rounded-full p-2 ${
                              activity.type === 'assignment' ? 'bg-blue-100 text-blue-600' :
                              activity.type === 'quiz' ? 'bg-green-100 text-green-600' :
                              activity.type === 'grade' ? 'bg-purple-100 text-purple-600' :
                              'bg-orange-100 text-orange-600'
                            }`}>
                              {activity.type === 'assignment' ? <BookOpen className="h-4 w-4" /> :
                               activity.type === 'quiz' ? <PlusCircle className="h-4 w-4" /> :
                               activity.type === 'grade' ? <Edit2 className="h-4 w-4" /> :
                               <Calendar className="h-4 w-4" />}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{activity.activity}</p>
                              <p className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {activity.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="ghost" size="sm" className="w-full" onClick={() => setActiveTab('activities')}>
                        View All
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            </TabsContent>
            
            {/* Subjects & Grades Tab */}
            <TabsContent value="subjects">
              <Card className="shadow-sm border-none">
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle>Subjects & Grades</CardTitle>
                      <CardDescription>Manage your subjects and view grades</CardDescription>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <div className="relative w-full sm:w-auto">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input placeholder="Search subjects..." className="w-full sm:w-60 pl-10 rounded-lg" />
                      </div>
                      <Select value={selectedSubject} onValueChange={handleSubjectChange}>
                        <SelectTrigger className="w-full sm:w-[180px] rounded-lg">
                          <SelectValue placeholder="Status Filter" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Filter by Status</SelectLabel>
                            <SelectItem value="all">All Subjects</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Course Code</TableHead>
                        <TableHead>Subject Name</TableHead>
                        <TableHead>Instructor</TableHead>
                        <TableHead>Credits</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSubjects.map((subject) => (
                        <TableRow key={subject.id}>
                          <TableCell className="font-medium">{subject.code}</TableCell>
                          <TableCell>{subject.name}</TableCell>
                          <TableCell>{subject.instructor}</TableCell>
                          <TableCell>{subject.credits}</TableCell>
                          <TableCell>
                            <Badge variant={
                              subject.grade === 'A+' || subject.grade === 'A' ? 'default' :
                              subject.grade === 'A-' || subject.grade === 'B+' ? 'secondary' :
                              'outline'
                            }>
                              {subject.grade}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={subject.status === 'Completed' ? 'outline' : 'secondary'}>
                              {subject.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" className="rounded-lg">View Details</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Performance Tab */}
            <TabsContent value="performance">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 shadow-sm border-none">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Performance Analytics</CardTitle>
                        <CardDescription>Detailed view of your academic performance</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" className="flex items-center gap-1 rounded-lg" onClick={handleAddScore}>
                        <PlusCircle className="h-4 w-4" />
                        Add Score
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {subjects.slice(0, 3).map((subject) => (
                        <div key={subject.id} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">{subject.name}</h4>
                              <p className="text-xs text-gray-500">{subject.code} • {subject.instructor}</p>
                            </div>
                            <span className={`font-medium text-sm rounded-md px-2 py-1 ${
                              subject.grade === 'A+' || subject.grade === 'A' ? 'bg-green-100 text-green-700' :
                              subject.grade === 'A-' || subject.grade === 'B+' ? 'bg-blue-100 text-blue-700' :
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {subject.grade}
                            </span>
                          </div>
                          <div className="bg-gray-100 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                subject.grade === 'A+' || subject.grade === 'A' ? 'bg-green-500' :
                                subject.grade === 'A-' || subject.grade === 'B+' ? 'bg-blue-500' :
                                'bg-orange-500'
                              }`}
                              style={{ width: `${subject.scores.reduce((acc, curr) => acc + curr.score, 0) / subject.scores.length}%` }}
                            ></div>
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            {subject.scores.map((score, idx) => (
                              <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm">
                                <p className="font-medium text-xs">{score.test}</p>
                                <p className="font-bold">{score.score}<span className="text-gray-500 font-normal">/{score.maxScore}</span></p>
                                <p className="text-xs text-gray-500">{score.date}</p>
                              </div>
                            ))}
                            <Button variant="outline" size="sm" className="h-auto border-dashed rounded-lg">
                              <PlusCircle className="h-4 w-4 mr-1" />
                              Add Score
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="shadow-sm border-none">
                  <CardHeader>
                    <CardTitle>Semester Overview</CardTitle>
                    <CardDescription>Current semester progress</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Overall GPA</p>
                        <p className="text-sm font-medium">3.8/4.0</p>
                      </div>
                      <Progress value={95} className="h-2" />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Target: 3.9</span>
                        <span className="text-green-600">Excellent</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Attendance</p>
                        <p className="text-sm font-medium">{studentInfo.attendance}%</p>
                      </div>
                      <Progress value={studentInfo.attendance} className="h-2" />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Minimum: 75%</span>
                        <span className="text-green-600">Good standing</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Assignments Completed</p>
                        <p className="text-sm font-medium">32/35</p>
                      </div>
                      <Progress value={91} className="h-2" />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>3 pending</span>
                        <span className="text-green-600">On track</span>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <h4 className="font-medium text-sm mb-3">Semester Status</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                          <span className="text-sm">Academic standing: Good</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                          <span className="text-sm">Credits completed: 68/120</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                          <span className="text-sm">Current semester: 5th</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* Activities Tab */}
            <TabsContent value="activities">
              <Card className="shadow-sm border-none">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Academic Activities</CardTitle>
                      <CardDescription>Track your academic activities and events</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="rounded-lg">
                        <Filter className="h-4 w-4 mr-1" />
                        Filter
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-lg">
                        <Download className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="absolute h-full w-px bg-gray-200 left-6 top-0"></div>
                    <div className="space-y-8">
                      {recentActivities.concat(recentActivities).map((activity, index) => (
                        <div key={`${activity.id}-${index}`} className="flex gap-6">
                          <div className={`rounded-full p-2 z-10 ${
                            activity.type === 'assignment' ? 'bg-blue-100 text-blue-600' :
                            activity.type === 'quiz' ? 'bg-green-100 text-green-600' :
                            activity.type === 'grade' ? 'bg-purple-100 text-purple-600' :
                            'bg-orange-100 text-orange-600'
                          }`}>
                            {activity.type === 'assignment' ? <BookOpen className="h-4 w-4" /> :
                             activity.type === 'quiz' ? <PlusCircle className="h-4 w-4" /> :
                             activity.type === 'grade' ? <Edit2 className="h-4 w-4" /> :
                             <Calendar className="h-4 w-4" />}
                          </div>
                          <div className="border-b pb-8 border-gray-100 w-full">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-medium">{activity.activity}</p>
                                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                  <Clock className="h-4 w-4" />
                                  {activity.time}
                                </p>
                              </div>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                            <p className="text-sm mt-2 text-gray-700">
                              {activity.type === 'assignment' 
                                ? 'Your assignment has been submitted successfully. You can check the status in the assignments section.' 
                                : activity.type === 'quiz'
                                ? 'Quiz completed with a score of 85%. You can review your answers in the quiz section.'
                                : activity.type === 'grade'
                                ? 'Your grade has been updated by your instructor. The new grade is now reflected in your profile.'
                                : 'You have successfully enrolled in a new course. The course materials are now available in your dashboard.'}
                            </p>
                            <div className="mt-3 flex gap-2">
                              <Button variant="outline" size="sm" className="h-8 rounded-lg">
                                <ExternalLink className="h-3 w-3 mr-1" />
                                View Details
                              </Button>
                              {activity.type === 'assignment' && (
                                <Button variant="outline" size="sm" className="h-8 rounded-lg">
                                  <Download className="h-3 w-3 mr-1" />
                                  Download
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-4 flex justify-center">
                  <Button variant="outline" className="rounded-lg">Load More Activities</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default StudentPortal;
