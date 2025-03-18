
import { Instagram, Facebook, Twitter, Linkedin, ExternalLink, Share2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Sample social media posts
const socialPosts = [
  {
    id: 1,
    platform: "instagram",
    author: "dnrpolytechnic",
    content: "Congratulations to our Computer Science students for winning the State Level Hackathon! #ProudMoment #TechInnovation",
    image: "https://placehold.co/600x600/e6f7ff/0078b3?text=Hackathon+Winners",
    likes: 245,
    comments: 32,
    date: "2 days ago",
    icon: Instagram
  },
  {
    id: 2,
    platform: "facebook",
    author: "DNR Polytechnic Official",
    content: "Admission open for 2024-25 academic year! Apply now for our diploma programs in Engineering and Technology. Limited seats available. #Admissions2024 #EngineeringDiploma",
    image: "https://placehold.co/600x315/e6f7ff/0078b3?text=Admissions+Open",
    likes: 189,
    comments: 45,
    shares: 67,
    date: "1 week ago",
    icon: Facebook
  },
  {
    id: 3,
    platform: "twitter",
    author: "@DNRPolytechnic",
    content: "Excited to announce our new collaboration with Tech Solutions Inc. for industrial training of our final year students. This partnership will provide valuable industry exposure to our budding engineers!",
    likes: 156,
    retweets: 28,
    date: "3 days ago",
    icon: Twitter
  },
  {
    id: 4,
    platform: "linkedin",
    author: "DNR Polytechnic College",
    content: "Proud to share that 92% of our 2023 graduates have been successfully placed in various companies across the country. Our placement cell continues to work diligently to provide excellent career opportunities for our students.",
    image: "https://placehold.co/600x400/e6f7ff/0078b3?text=Placement+Success",
    likes: 312,
    comments: 24,
    date: "2 weeks ago",
    icon: Linkedin
  },
  {
    id: 5,
    platform: "instagram",
    author: "dnrpolytechnic",
    content: "Glimpses from our Annual Sports Day celebration. Congratulations to all participants and winners! #SportsDay2023 #CollegeLife",
    image: "https://placehold.co/600x600/e6f7ff/0078b3?text=Sports+Day",
    likes: 278,
    comments: 37,
    date: "1 month ago",
    icon: Instagram
  },
  {
    id: 6,
    platform: "facebook",
    author: "DNR Polytechnic Official",
    content: "Our students from the Mechanical Engineering department showcasing their project at the State Technical Exhibition. Innovation at its best! #StudentProjects #TechnicalExhibition",
    image: "https://placehold.co/600x315/e6f7ff/0078b3?text=Technical+Exhibition",
    likes: 205,
    comments: 29,
    shares: 41,
    date: "3 weeks ago",
    icon: Facebook
  }
];

const SocialMediaIcon = ({ platform }: { platform: string }) => {
  switch (platform) {
    case "instagram":
      return <Instagram className="h-5 w-5 text-pink-600" />;
    case "facebook":
      return <Facebook className="h-5 w-5 text-blue-600" />;
    case "twitter":
      return <Twitter className="h-5 w-5 text-sky-500" />;
    case "linkedin":
      return <Linkedin className="h-5 w-5 text-blue-700" />;
    default:
      return null;
  }
};

const SocialMediaCard = ({ post }: { post: any }) => (
  <Card className="overflow-hidden hover:shadow-md transition-shadow">
    <div className="p-4 flex items-center space-x-2 border-b">
      <SocialMediaIcon platform={post.platform} />
      <div>
        <p className="font-medium">{post.author}</p>
        <p className="text-xs text-gray-500">{post.date}</p>
      </div>
    </div>
    
    {post.image && (
      <div className="aspect-w-16 aspect-h-10 sm:aspect-w-3 sm:aspect-h-2">
        <img 
          src={post.image} 
          alt="Social media post" 
          className="object-cover w-full h-full"
        />
      </div>
    )}
    
    <CardContent className="p-4">
      <p className="text-gray-700 mb-4">{post.content}</p>
      
      <div className="flex items-center space-x-4 text-sm text-gray-500">
        {post.likes && (
          <span className="flex items-center">
            <span className="mr-1">👍</span> {post.likes}
          </span>
        )}
        {post.comments && (
          <span className="flex items-center">
            <span className="mr-1">💬</span> {post.comments}
          </span>
        )}
        {post.shares && (
          <span className="flex items-center">
            <span className="mr-1">↗️</span> {post.shares}
          </span>
        )}
        {post.retweets && (
          <span className="flex items-center">
            <span className="mr-1">🔄</span> {post.retweets}
          </span>
        )}
      </div>
    </CardContent>
  </Card>
);

const SocialMedia = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Social Media" 
        description="Stay connected with our latest updates and announcements"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Instagram className="h-10 w-10 text-pink-600 mb-2" />
              <h3 className="font-medium">Instagram</h3>
              <p className="text-sm text-gray-500">@dnrpolytechnic</p>
            </a>
            
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Facebook className="h-10 w-10 text-blue-600 mb-2" />
              <h3 className="font-medium">Facebook</h3>
              <p className="text-sm text-gray-500">DNR Polytechnic Official</p>
            </a>
            
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Twitter className="h-10 w-10 text-sky-500 mb-2" />
              <h3 className="font-medium">Twitter</h3>
              <p className="text-sm text-gray-500">@DNRPolytechnic</p>
            </a>
            
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <Linkedin className="h-10 w-10 text-blue-700 mb-2" />
              <h3 className="font-medium">LinkedIn</h3>
              <p className="text-sm text-gray-500">DNR Polytechnic College</p>
            </a>
          </div>
        </section>
        
        <section className="mb-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-primary">Recent Posts</h2>
            <Button variant="outline" className="gap-2">
              <ExternalLink className="h-4 w-4" />
              View All
            </Button>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {socialPosts.map((post) => (
              <SocialMediaCard key={post.id} post={post} />
            ))}
          </div>
        </section>
        
        <section>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center">
              <Share2 className="h-6 w-6 mr-2" />
              Share Your College Experience
            </h2>
            <p className="text-gray-600 mb-6">
              Are you a current student or alumni? Share your college experiences, achievements, or memories on social media using our official hashtags.
            </p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">#DNRPolytechnic</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">#DNRPride</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">#DNRStudentLife</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">#DNREngineers</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">#TechEducation</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline">
                <Instagram className="h-4 w-4 mr-2" />
                Follow on Instagram
              </Button>
              <Button variant="outline">
                <Facebook className="h-4 w-4 mr-2" />
                Like on Facebook
              </Button>
              <Button variant="outline">
                <Twitter className="h-4 w-4 mr-2" />
                Follow on Twitter
              </Button>
              <Button variant="outline">
                <Linkedin className="h-4 w-4 mr-2" />
                Connect on LinkedIn
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SocialMedia;
