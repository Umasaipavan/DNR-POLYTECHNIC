import { useState } from 'react';
import { Mail, MailOpen, CheckCircle, Bell, Calendar, FileText, Briefcase } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

// Sample newsletter issues
const newsletterIssues = [
  {
    id: 1,
    title: "DNR Polytechnic Newsletter - March 2024",
    description: "Featuring the latest campus events, student achievements, and upcoming admissions information.",
    date: "March 15, 2024",
    thumbnail: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop",
    icon: FileText
  },
  {
    id: 2,
    title: "DNR Polytechnic Newsletter - February 2024",
    description: "Highlights from Technical Symposium, placement statistics, and faculty recognition.",
    date: "February 12, 2024",
    thumbnail: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop",
    icon: FileText
  },
  {
    id: 3,
    title: "DNR Polytechnic Newsletter - January 2024",
    description: "New year special edition with updates on new laboratory equipment and academic achievements.",
    date: "January 10, 2024",
    thumbnail: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop",
    icon: FileText
  }
];

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [preferences, setPreferences] = useState({
    events: true,
    admissions: true,
    academics: true,
    placements: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would submit to a backend service
    console.log("Submitted email:", email, "with preferences:", preferences);
    setSubscribed(true);
  };

  const handlePreferenceChange = (preference: keyof typeof preferences) => {
    setPreferences(prev => ({
      ...prev,
      [preference]: !prev[preference]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Newsletter Subscription" 
        description="Stay updated with the latest news, events, and announcements"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 mb-16">
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-primary" />
                  Subscribe to Our Newsletter
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!subscribed ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <Label>Subscription Preferences</Label>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="events" 
                          checked={preferences.events}
                          onCheckedChange={() => handlePreferenceChange('events')}
                        />
                        <label 
                          htmlFor="events" 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Campus Events & Activities
                        </label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="admissions" 
                          checked={preferences.admissions}
                          onCheckedChange={() => handlePreferenceChange('admissions')}
                        />
                        <label 
                          htmlFor="admissions" 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Admission Updates & Deadlines
                        </label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="academics" 
                          checked={preferences.academics}
                          onCheckedChange={() => handlePreferenceChange('academics')}
                        />
                        <label 
                          htmlFor="academics" 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Academic News & Achievements
                        </label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="placements" 
                          checked={preferences.placements}
                          onCheckedChange={() => handlePreferenceChange('placements')}
                        />
                        <label 
                          htmlFor="placements" 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Placement & Career Opportunities
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-gray-500 mb-4">
                        By subscribing, you agree to receive our newsletter and accept our privacy policy. You can unsubscribe at any time.
                      </p>
                      <Button type="submit" className="w-full">Subscribe</Button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Thank You for Subscribing!</h3>
                    <p className="text-gray-600 mb-6">
                      You've successfully subscribed to our newsletter. You'll receive updates based on your preferences.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSubscribed(false);
                        setEmail("");
                      }}
                    >
                      Modify Subscription
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <MailOpen className="h-5 w-5 mr-2 text-primary" />
                  Newsletter Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <Bell className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Stay Updated</h4>
                      <p className="text-gray-600">
                        Receive timely updates about campus events, admission deadlines, and important announcements.
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Never Miss an Event</h4>
                      <p className="text-gray-600">
                        Get reminders for upcoming workshops, seminars, cultural festivals, and technical competitions.
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Exclusive Content</h4>
                      <p className="text-gray-600">
                        Access special articles, student success stories, and faculty interviews not available elsewhere.
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex items-start space-x-3">
                    <Briefcase className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Career Opportunities</h4>
                      <p className="text-gray-600">
                        Be the first to know about placement drives, internships, and career development programs.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Previous Newsletters</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {newsletterIssues.map((issue) => (
              <Card key={issue.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <img 
                    src={issue.thumbnail} 
                    alt={issue.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{issue.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 mb-2">{issue.date}</p>
                  <p className="text-gray-600 mb-4">{issue.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Read Newsletter
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Newsletter;
