
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, Download, BookOpen, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';

// Academic calendar events data
const academicEvents = [
  {
    date: new Date(2024, 7, 1), // August 1, 2024
    title: "First Semester Begins",
    description: "Orientation for new students",
    type: "start"
  },
  {
    date: new Date(2024, 7, 15), // August 15, 2024
    title: "Independence Day",
    description: "College closed for Independence Day celebrations",
    type: "holiday"
  },
  {
    date: new Date(2024, 9, 2), // October 2, 2024
    title: "Gandhi Jayanti",
    description: "National holiday",
    type: "holiday"
  },
  {
    date: new Date(2024, 9, 20), // October 20, 2024
    title: "Mid-semester Examinations",
    description: "Mid-semester examinations begin for all courses",
    type: "exam"
  },
  {
    date: new Date(2024, 10, 12), // November 12, 2024
    title: "Diwali Break",
    description: "College closed for Diwali festival",
    type: "holiday"
  },
  {
    date: new Date(2024, 11, 15), // December 15, 2024
    title: "End-semester Examinations",
    description: "Final examinations for first semester",
    type: "exam"
  },
  {
    date: new Date(2025, 0, 10), // January 10, 2025
    title: "Winter Break Ends",
    description: "Students return to campus",
    type: "start"
  },
  {
    date: new Date(2025, 0, 15), // January 15, 2025
    title: "Second Semester Begins",
    description: "Classes commence for the second semester",
    type: "start"
  },
  {
    date: new Date(2025, 2, 10), // March 10, 2025
    title: "Mid-semester Examinations",
    description: "Mid-semester examinations begin for all courses",
    type: "exam"
  },
  {
    date: new Date(2025, 3, 14), // April 14, 2025
    title: "Dr. Ambedkar Jayanti",
    description: "National holiday",
    type: "holiday"
  },
  {
    date: new Date(2025, 4, 15), // May 15, 2025
    title: "End-semester Examinations",
    description: "Final examinations for second semester",
    type: "exam"
  },
  {
    date: new Date(2025, 5, 1), // June 1, 2025
    title: "Summer Break Begins",
    description: "College closed for summer vacation",
    type: "holiday"
  },
  {
    date: new Date(2025, 6, 15), // July 15, 2025
    title: "Faculty Development Program",
    description: "Training session for faculty members",
    type: "faculty"
  }
];

// Calendar Downloads
const calendarDownloads = [
  {
    title: "Academic Calendar 2024-25",
    description: "Complete academic schedule including examination dates",
    type: "PDF",
    size: "1.2 MB",
    icon: CalendarIcon,
    downloadUrl: "#"
  },
  {
    title: "Examination Schedule",
    description: "Detailed examination timetable for all courses",
    type: "PDF",
    size: "0.8 MB",
    icon: BookOpen,
    downloadUrl: "#"
  },
  {
    title: "Holiday List 2024-25",
    description: "List of holidays and vacation periods",
    type: "PDF",
    size: "0.5 MB",
    icon: CalendarIcon,
    downloadUrl: "#"
  }
];

// Helper function to check if a date has an event
const hasEvent = (date: Date) => {
  return academicEvents.some(
    event => event.date.toDateString() === date.toDateString()
  );
};

// Helper function to get event for a date
const getEvent = (date: Date) => {
  return academicEvents.find(
    event => event.date.toDateString() === date.toDateString()
  );
};

const AcademicCalendar = () => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  
  // Filter events for the currently displayed month
  const currentMonthEvents = academicEvents.filter(
    event => 
      event.date.getMonth() === currentDate.getMonth() && 
      event.date.getFullYear() === currentDate.getFullYear()
  ).sort((a, b) => a.date.getTime() - b.date.getTime());

  // Event for selected date
  const selectedEvent = selectedDate ? getEvent(selectedDate) : undefined;
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Academic Calendar" 
        description="Important dates and events for the academic year 2024-25"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar Section */}
          <div className="lg:col-span-2">
            <Card className="calendar-card shadow-lg animate-fade-up">
              <CardHeader className="calendar-header">
                <CardTitle className="text-white">Academic Year 2024-25</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      onMonthChange={setCurrentDate}
                      className="rounded-md border shadow-sm"
                      modifiers={{
                        event: (date) => hasEvent(date)
                      }}
                      modifiersClassNames={{
                        event: "calendar-day event"
                      }}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-4">
                      {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })} Events
                    </h3>
                    
                    {currentMonthEvents.length > 0 ? (
                      <div className="space-y-3">
                        {currentMonthEvents.map((event, index) => (
                          <div 
                            key={index} 
                            className="event-item animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium">{event.title}</h4>
                                <p className="text-sm text-gray-600">{event.description}</p>
                              </div>
                              <span className="text-sm text-gray-500">
                                {event.date.getDate()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center py-8">No events scheduled for this month</p>
                    )}
                  </div>
                </div>
                
                {/* Selected date event details */}
                {selectedEvent && (
                  <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20 animate-fade-in">
                    <h3 className="font-medium flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4" />
                      {selectedEvent.date.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </h3>
                    <div className="mt-2">
                      <h4 className="font-medium text-primary">{selectedEvent.title}</h4>
                      <p className="text-sm text-gray-600">{selectedEvent.description}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          {/* Downloads and Additional Info */}
          <div className="lg:col-span-1">
            <Tabs defaultValue="downloads" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="downloads" className="flex-1">Downloads</TabsTrigger>
                <TabsTrigger value="info" className="flex-1">Important Dates</TabsTrigger>
              </TabsList>
              
              <TabsContent value="downloads" className="mt-4">
                <Card className="calendar-card animate-fade-up delay-200">
                  <CardHeader>
                    <CardTitle className="text-lg">Calendar Downloads</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {calendarDownloads.map((item, index) => (
                        <div 
                          key={index} 
                          className="p-4 border rounded-lg hover:bg-gray-50 transition-colors animate-fade-in"
                          style={{ animationDelay: `${200 + index * 100}ms` }}
                        >
                          <div className="flex items-start gap-3">
                            <item.icon className="h-5 w-5 text-primary mt-1" />
                            <div className="flex-1">
                              <h4 className="font-medium">{item.title}</h4>
                              <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                              <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                                <span>Type: {item.type}</span>
                                <span>Size: {item.size}</span>
                              </div>
                              <Button className="w-full" variant="outline">
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="info" className="mt-4">
                <Card className="calendar-card animate-fade-up delay-200">
                  <CardHeader>
                    <CardTitle className="text-lg">Key Academic Dates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { type: "start", label: "Semester Start", color: "bg-green-100 text-green-800" },
                        { type: "exam", label: "Examinations", color: "bg-red-100 text-red-800" },
                        { type: "holiday", label: "Holidays", color: "bg-blue-100 text-blue-800" },
                        { type: "faculty", label: "Faculty Events", color: "bg-purple-100 text-purple-800" }
                      ].map((category, index) => (
                        <div 
                          key={index}
                          className="flex items-center gap-2 animate-fade-in"
                          style={{ animationDelay: `${200 + index * 100}ms` }}
                        >
                          <span className={`w-3 h-3 rounded-full ${category.color.split(' ')[0]}`}></span>
                          <span className="text-sm">{category.label}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 space-y-4">
                      {academicEvents
                        .filter(event => new Date() <= event.date)
                        .slice(0, 5)
                        .map((event, index) => (
                          <div 
                            key={index} 
                            className={`p-3 rounded-lg flex items-start gap-3 animate-fade-in
                              ${event.type === 'start' ? 'bg-green-50' : ''}
                              ${event.type === 'exam' ? 'bg-red-50' : ''}
                              ${event.type === 'holiday' ? 'bg-blue-50' : ''}
                              ${event.type === 'faculty' ? 'bg-purple-50' : ''}
                            `}
                            style={{ animationDelay: `${400 + index * 100}ms` }}
                          >
                            <div className="mt-1">
                              <Check className={`h-5 w-5 
                                ${event.type === 'start' ? 'text-green-500' : ''}
                                ${event.type === 'exam' ? 'text-red-500' : ''}
                                ${event.type === 'holiday' ? 'text-blue-500' : ''}
                                ${event.type === 'faculty' ? 'text-purple-500' : ''}
                              `} />
                            </div>
                            <div>
                              <h4 className="font-medium">{event.title}</h4>
                              <p className="text-sm text-gray-600">{event.description}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                {event.date.toLocaleDateString('en-US', { 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicCalendar;
