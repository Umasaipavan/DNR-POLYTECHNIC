
import { useState } from 'react';
import { User, Key, BarChart, Calendar, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const ParentPortal = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
  });

  // Sample student data for demonstration
  const studentData = {
    name: "Rahul Kumar",
    regNo: "DNR2021CSE045",
    course: "Diploma in Computer Science Engineering",
    semester: "4th Semester",
    attendance: {
      overall: "85%",
      subjects: [
        { name: "Database Management", percentage: "92%" },
        { name: "Computer Networks", percentage: "78%" },
        { name: "Operating Systems", percentage: "88%" },
        { name: "Web Development", percentage: "90%" },
      ]
    },
    academics: {
      cgpa: "8.4/10",
      subjects: [
        { name: "Database Management", grade: "A", marks: "85/100" },
        { name: "Computer Networks", grade: "B+", marks: "78/100" },
        { name: "Operating Systems", grade: "A", marks: "86/100" },
        { name: "Web Development", grade: "A", marks: "90/100" },
      ]
    },
    feeDetails: {
      total: "₹45,000",
      paid: "₹30,000",
      pending: "₹15,000",
      history: [
        { date: "08/08/2023", amount: "₹15,000", receipt: "DNR/2023-24/08082" },
        { date: "10/11/2023", amount: "₹15,000", receipt: "DNR/2023-24/10115" },
      ]
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would authenticate with backend
    // For demo, we're allowing any login
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ username: '', password: '' });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <PageHeader 
          title="Parent Portal" 
          description="Monitor your ward's academic progress and attendance"
        />
        
        <div className="max-w-md mx-auto py-12 px-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-center">Login to Parent Portal</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <Input
                      id="username"
                      name="username"
                      value={loginData.username}
                      onChange={handleChange}
                      placeholder="Enter your username or registration number"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Key className="h-5 w-5 text-gray-400" />
                    </div>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      value={loginData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <Button type="submit" className="w-full">Login</Button>
              </form>
              
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  Forgot password? <a href="#" className="text-primary hover:underline">Reset Password</a>
                </p>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-4">New to Parent Portal?</h3>
            <p className="text-gray-600 mb-4">
              If you haven't registered yet, please contact the administrative office with your ward's registration number to get your login credentials.
            </p>
            <p className="text-gray-600">
              For any technical issues, please email <span className="text-primary">support@dnrpolytechnic.edu</span> or call <span className="text-primary">+91 9876543210</span>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Parent Portal" 
        description="Monitor your ward's academic progress and attendance"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold">Welcome, Parent of {studentData.name}</h2>
            <p className="text-gray-600">Registration Number: {studentData.regNo}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>Logout</Button>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <User className="h-5 w-5 mr-2 text-primary" />
                Student Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-2">
                <div className="flex justify-between">
                  <dt className="text-gray-500">Name:</dt>
                  <dd className="font-medium">{studentData.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Reg No:</dt>
                  <dd className="font-medium">{studentData.regNo}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Course:</dt>
                  <dd className="font-medium">{studentData.course}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Semester:</dt>
                  <dd className="font-medium">{studentData.semester}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-primary" />
                Attendance Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <p className="text-gray-500 mb-1">Overall Attendance</p>
                <div className="flex items-center">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-primary h-2.5 rounded-full" 
                      style={{ width: studentData.attendance.overall }}
                    ></div>
                  </div>
                  <span className="ml-2 font-medium">{studentData.attendance.overall}</span>
                </div>
              </div>
              <div className="space-y-3">
                {studentData.attendance.subjects.map((subject, index) => (
                  <div key={index}>
                    <p className="text-gray-500 text-sm mb-1">{subject.name}</p>
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: subject.percentage }}
                        ></div>
                      </div>
                      <span className="ml-2 text-sm">{subject.percentage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <BarChart className="h-5 w-5 mr-2 text-primary" />
                Academic Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex justify-between items-center">
                  <p className="text-gray-500">Current CGPA</p>
                  <p className="text-xl font-bold text-primary">{studentData.academics.cgpa}</p>
                </div>
              </div>
              <div className="space-y-3">
                {studentData.academics.subjects.map((subject, index) => (
                  <div key={index} className="flex justify-between">
                    <p className="text-gray-600 text-sm">{subject.name}</p>
                    <div className="flex gap-2">
                      <span className="text-sm font-medium">{subject.grade}</span>
                      <span className="text-sm text-gray-500">({subject.marks})</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <section className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-bold text-primary mb-4 flex items-center">
            <Clock className="h-5 w-5 mr-2" />
            Fee Payment History
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Receipt Number</th>
                  <th className="text-left py-3 px-4 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {studentData.feeDetails.history.map((payment, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4">{payment.date}</td>
                    <td className="py-3 px-4">{payment.receipt}</td>
                    <td className="py-3 px-4">{payment.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-4 bg-gray-50 rounded-md">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600">Total Fee</p>
                <p className="font-medium">{studentData.feeDetails.total}</p>
              </div>
              <div>
                <p className="text-gray-600">Paid Amount</p>
                <p className="font-medium text-green-600">{studentData.feeDetails.paid}</p>
              </div>
              <div>
                <p className="text-gray-600">Pending Amount</p>
                <p className="font-medium text-red-600">{studentData.feeDetails.pending}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ParentPortal;
