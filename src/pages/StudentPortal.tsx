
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
  Cell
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
  Bell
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
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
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

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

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
  
  const filteredSubjects = selectedSubject === 'all' 
    ? subjects 
    : subjects.filter(subject => subject.status === selectedSubject);
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Header with Student Info */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-white">
                  <AvatarImage src={studentInfo.photo} alt={studentInfo.name} />
                  <AvatarFallback>{studentInfo.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold flex items-center gap-2">
                    {studentInfo.name}
                    <Button variant="ghost" size="icon" className="h-5 w-5 text-white/80 hover:text-white" onClick={handleProfileEdit}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </h1>
                  <p className="text-blue-100">{studentInfo.class}</p>
                  <p className="text-blue-100 text-sm">ID: {studentInfo.id}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4">
                <div className="bg-white/10 rounded-lg px-4 py-2 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Attendance</p>
                  <p className="text-xl font-bold">{studentInfo.attendance}%</p>
                </div>
                <div className="bg-white/10 rounded-lg px-4 py-2 backdrop-blur-sm">
                  <p className="text-sm text-blue-100">Rank</p>
                  <p className="text-xl font-bold">{studentInfo.rank}/{studentInfo.totalStudents}</p>
                </div>
                <div className="relative">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="relative h-10 w-10 rounded-full bg-white/10 hover:bg-white/20"
                    onClick={() => setShowNotifications(!showNotifications)}
                  >
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-0 right-0 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </Button>
                  
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50 overflow-hidden">
                      <div className="p-3 border-b border-gray-200 flex justify-between items-center">
                        <h3 className="font-medium">Notifications</h3>
                        <Button variant="ghost" size="sm" className="text-xs">Mark all as read</Button>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map(notification => (
                          <div 
                            key={notification.id} 
                            className={`p-3 border-b border-gray-100 hover:bg-gray-50 ${!notification.read ? 'bg-blue-50' : ''}`}
                          >
                            <p className="text-sm">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        ))}
                      </div>
                      <div className="p-2 text-center">
                        <Button variant="ghost" size="sm" className="text-xs w-full">View all notifications</Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-4 mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="subjects">Subjects & Grades</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="activities">Recent Activities</TabsTrigger>
            </TabsList>
            
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Score Trends Card */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Score Trends</CardTitle>
                    <CardDescription>Your performance compared to class average</CardDescription>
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
                              <div className="bg-white p-2 border border-gray-200 shadow-md rounded-md">
                                <p className="font-medium">{payload[0].payload.month}</p>
                                <p className="text-blue-600">Your Score: {payload[0].value}</p>
                                <p className="text-gray-600">Class Avg: {payload[1].value}</p>
                              </div>
                            );
                          }
                          return null;
                        }} />
                        <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="average" stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                
                {/* Subject Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle>Subject Performance</CardTitle>
                    <CardDescription>Your current term scores by subject</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={subjectData} layout="vertical" margin={{ top: 5, right: 30, left: 30, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis type="number" domain={[0, 100]} />
                        <YAxis dataKey="subject" type="category" width={80} />
                        <Tooltip />
                        <Bar dataKey="score" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                          {subjectData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.score >= 80 ? '#10b981' : entry.score >= 70 ? '#3b82f6' : '#f59e0b'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Course Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Distribution</CardTitle>
                    <CardDescription>Breakdown by assessment type</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[250px]">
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
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {coursePerformance.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                
                {/* Recent Activities */}
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Recent Activities</CardTitle>
                    <CardDescription>Your recent academic activities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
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
                  <CardFooter className="border-t pt-4">
                    <Button variant="ghost" size="sm" className="w-full">View All Activities</Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
            
            {/* Subjects & Grades Tab */}
            <TabsContent value="subjects">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle>Subjects & Grades</CardTitle>
                      <CardDescription>Manage your subjects and view grades</CardDescription>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <Search className="h-4 w-4 text-gray-500" />
                        <Input placeholder="Search subjects..." className="w-full sm:w-auto" />
                      </div>
                      <Select value={selectedSubject} onValueChange={handleSubjectChange}>
                        <SelectTrigger className="w-full sm:w-[180px]">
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
                          <TableCell className="font-medium">{subject.name}</TableCell>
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
                            <Button variant="ghost" size="sm">View Details</Button>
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
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Performance Analytics</CardTitle>
                        <CardDescription>Detailed view of your academic performance</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={handleAddScore}>
                        <PlusCircle className="h-4 w-4" />
                        Add Score
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {subjects.slice(0, 3).map((subject) => (
                        <div key={subject.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{subject.name}</h4>
                            <span className={`font-medium ${
                              subject.grade === 'A+' || subject.grade === 'A' ? 'text-green-600' :
                              subject.grade === 'A-' || subject.grade === 'B+' ? 'text-blue-600' :
                              'text-orange-500'
                            }`}>
                              {subject.grade}
                            </span>
                          </div>
                          <div className="bg-gray-100 rounded-full h-1.5">
                            <div 
                              className={`h-1.5 rounded-full ${
                                subject.grade === 'A+' || subject.grade === 'A' ? 'bg-green-500' :
                                subject.grade === 'A-' || subject.grade === 'B+' ? 'bg-blue-500' :
                                'bg-orange-500'
                              }`}
                              style={{ width: `${subject.scores.reduce((acc, curr) => acc + curr.score, 0) / subject.scores.length}%` }}
                            ></div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {subject.scores.map((score, idx) => (
                              <Badge key={idx} variant="outline" className="bg-white">
                                {score.test}: {score.score}/{score.maxScore}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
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
                      <p className="text-xs text-gray-500 text-right">Excellent</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Attendance</p>
                        <p className="text-sm font-medium">{studentInfo.attendance}%</p>
                      </div>
                      <Progress value={studentInfo.attendance} className="h-2" />
                      <p className="text-xs text-gray-500 text-right">Good standing</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm font-medium">Assignments Completed</p>
                        <p className="text-sm font-medium">32/35</p>
                      </div>
                      <Progress value={91} className="h-2" />
                      <p className="text-xs text-gray-500 text-right">On track</p>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <h4 className="font-medium text-sm mb-3">Semester Status</h4>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        <span className="text-sm">Academic standing: Good</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                        <span className="text-sm">Credits completed: 68/120</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* Activities Tab */}
            <TabsContent value="activities">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Academic Activities</CardTitle>
                  <CardDescription>Track your recent academic activities and events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="absolute h-full w-0.5 bg-gray-200 left-3.5 top-0"></div>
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
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                              <Clock className="h-4 w-4" />
                              {activity.time}
                            </p>
                            <p className="text-sm mt-2">
                              {activity.type === 'assignment' 
                                ? 'Your assignment has been submitted successfully. You can check the status in the assignments section.' 
                                : activity.type === 'quiz'
                                ? 'Quiz completed with a score of 85%. You can review your answers in the quiz section.'
                                : activity.type === 'grade'
                                ? 'Your grade has been updated by your instructor. The new grade is now reflected in your profile.'
                                : 'You have successfully enrolled in a new course. The course materials are now available in your dashboard.'}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-4 flex justify-center">
                  <Button variant="outline">Load More Activities</Button>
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
