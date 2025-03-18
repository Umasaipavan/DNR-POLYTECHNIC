
import Navbar from '@/components/Navbar';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-fade-up">
            <h1 className="text-4xl font-bold text-primary">About Us</h1>
            <p className="mt-4 text-lg text-gray-600">
              Coming soon...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
