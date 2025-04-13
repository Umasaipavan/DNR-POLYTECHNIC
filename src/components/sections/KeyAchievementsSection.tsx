
import React from 'react';
import { Award, BookOpen, Laptop } from 'lucide-react';

interface Achievement {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface KeyAchievementsSectionProps {
  achievements: Achievement[];
}

const KeyAchievementsSection: React.FC<KeyAchievementsSectionProps> = ({ achievements }) => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Key Achievements</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Excellence is not just a goal but a continuous journey at DNR Polytechnic
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="flex justify-center mb-4">
                {achievement.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">{achievement.title}</h3>
              <p className="text-gray-600">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyAchievementsSection;
