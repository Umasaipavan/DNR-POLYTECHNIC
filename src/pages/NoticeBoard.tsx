
import { Bell, Calendar, Megaphone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const notices = [
  {
    id: 1,
    title: "End Semester Examination Schedule",
    date: "2024-03-15",
    type: "exam",
    content: "The end semester examinations for all departments will commence from April 1st, 2024.",
    icon: Calendar
  },
  {
    id: 2,
    title: "College Annual Day Celebration",
    date: "2024-03-20",
    type: "event",
    content: "Annual Day celebrations will be held on March 25th, 2024 in the college auditorium.",
    icon: Bell
  },
  {
    id: 3,
    title: "Fee Payment Reminder",
    date: "2024-03-10",
    type: "important",
    content: "Last date for payment of second semester fees is March 31st, 2024.",
    icon: Megaphone
  }
];

const NoticeBoard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Notice Board" 
        description="Stay updated with the latest announcements and important dates"
      />
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {notices.map((notice) => (
            <Card key={notice.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center space-x-4">
                <notice.icon className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg">{notice.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-2">
                  {new Date(notice.date).toLocaleDateString()}
                </p>
                <p className="text-gray-600">{notice.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;
