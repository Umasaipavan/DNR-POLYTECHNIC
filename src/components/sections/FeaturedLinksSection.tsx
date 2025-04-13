
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface FeaturedLink {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}

interface FeaturedLinksSectionProps {
  featuredLinks: FeaturedLink[];
}

const FeaturedLinksSection: React.FC<FeaturedLinksSectionProps> = ({ featuredLinks }) => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 animate-fade-up">Explore DNR Polytechnic</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredLinks.map((item) => (
            <Card key={item.title} className="border-2 border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 stagger-item">
              <CardHeader className="pb-2">
                <div className="mb-2">{item.icon}</div>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="mt-2 w-full hover:bg-blue-50 hover:text-blue-700">
                  <Link to={item.link}>Explore {item.title}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedLinksSection;
