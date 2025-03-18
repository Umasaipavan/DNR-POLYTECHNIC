
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const socialMediaPlatforms = [
  {
    name: "Instagram",
    handle: "@dnrpolytechnic",
    followers: "5.2K",
    icon: Instagram,
    color: "hover:bg-pink-500",
    url: "#"
  },
  {
    name: "Facebook",
    handle: "DNR Polytechnic Official",
    followers: "8.7K",
    icon: Facebook,
    color: "hover:bg-blue-600",
    url: "#"
  },
  {
    name: "Twitter",
    handle: "@DNRPoly",
    followers: "3.1K",
    icon: Twitter,
    color: "hover:bg-sky-500",
    url: "#"
  },
  {
    name: "LinkedIn",
    handle: "DNR Polytechnic College",
    followers: "10K+",
    icon: Linkedin,
    color: "hover:bg-blue-700",
    url: "#"
  }
];

const SocialMedia = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Social Media" 
        description="Connect with us on social media platforms"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {socialMediaPlatforms.map((platform) => (
            <Card key={platform.name}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <platform.icon className="h-5 w-5" />
                  {platform.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-2">{platform.handle}</p>
                <p className="text-sm text-gray-500 mb-4">{platform.followers} followers</p>
                <Button 
                  className={`w-full ${platform.color}`}
                  variant="outline"
                  onClick={() => window.open(platform.url, '_blank')}
                >
                  <platform.icon className="h-4 w-4 mr-2" />
                  Follow Us
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Latest Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Social media feed integration will be displayed here. Follow us on our social media platforms to stay updated with college news, events, and achievements.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SocialMedia;
