
import { PlusIcon, MinusIcon, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type FAQItem = {
  id: number;
  question: string;
  answer: string;
  category: 'admissions' | 'academics' | 'hostel' | 'fees';
};

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What are the admission requirements for diploma programs?",
    answer: "Candidates must have passed 10th standard with a minimum of 35% marks in Mathematics and Science. Selection is based on merit in the qualifying examination or through entrance tests as per government norms.",
    category: 'admissions'
  },
  {
    id: 2,
    question: "When does the academic year begin?",
    answer: "The academic year typically begins in the month of August. However, exact dates may vary each year and will be announced on the college website and notice board.",
    category: 'academics'
  },
  {
    id: 3,
    question: "Are hostel facilities available for girls and boys?",
    answer: "Yes, DNR Polytechnic provides separate hostel facilities for both boys and girls with modern amenities, 24/7 security, clean drinking water, and nutritious food.",
    category: 'hostel'
  },
  {
    id: 4,
    question: "What is the fee structure for various diploma courses?",
    answer: "The fee structure varies by program and is subject to change as per government regulations. Generally, fees range from ₹25,000 to ₹45,000 per year depending on the course. Detailed fee structure is available at the administrative office.",
    category: 'fees'
  },
  {
    id: 5,
    question: "Are scholarships available for meritorious students?",
    answer: "Yes, various scholarships are available including government scholarships, merit-based institutional scholarships, and scholarships for economically disadvantaged students.",
    category: 'fees'
  },
  {
    id: 6,
    question: "What is the attendance requirement to appear for exams?",
    answer: "Students must maintain a minimum of 75% attendance in theory classes and 80% in practical sessions to be eligible for final examinations.",
    category: 'academics'
  }
];

const FAQ = () => {
  const [openItemId, setOpenItemId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  const toggleItem = (id: number) => {
    setOpenItemId(openItemId === id ? null : id);
  };
  
  const filteredFAQs = activeCategory === 'all' 
    ? faqData 
    : faqData.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Frequently Asked Questions" 
        description="Find answers to common questions about our programs, admissions, and campus life"
      />
      
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-center gap-2 flex-wrap">
          <button 
            onClick={() => setActiveCategory('all')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              activeCategory === 'all' 
                ? "bg-primary text-white" 
                : "bg-white text-gray-700 hover:bg-gray-100"
            )}
          >
            All
          </button>
          <button 
            onClick={() => setActiveCategory('admissions')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              activeCategory === 'admissions' 
                ? "bg-primary text-white" 
                : "bg-white text-gray-700 hover:bg-gray-100"
            )}
          >
            Admissions
          </button>
          <button 
            onClick={() => setActiveCategory('academics')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              activeCategory === 'academics' 
                ? "bg-primary text-white" 
                : "bg-white text-gray-700 hover:bg-gray-100"
            )}
          >
            Academics
          </button>
          <button 
            onClick={() => setActiveCategory('hostel')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              activeCategory === 'hostel' 
                ? "bg-primary text-white" 
                : "bg-white text-gray-700 hover:bg-gray-100"
            )}
          >
            Hostel
          </button>
          <button 
            onClick={() => setActiveCategory('fees')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              activeCategory === 'fees' 
                ? "bg-primary text-white" 
                : "bg-white text-gray-700 hover:bg-gray-100"
            )}
          >
            Fees & Scholarships
          </button>
        </div>
        
        <div className="space-y-4">
          {filteredFAQs.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div 
                className="p-6 flex justify-between items-center cursor-pointer"
                onClick={() => toggleItem(item.id)}
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <h3 className="font-medium text-lg">{item.question}</h3>
                </div>
                <div>
                  {openItemId === item.id ? (
                    <MinusIcon className="h-5 w-5 text-gray-500" />
                  ) : (
                    <PlusIcon className="h-5 w-5 text-gray-500" />
                  )}
                </div>
              </div>
              {openItemId === item.id && (
                <CardContent className="pt-0 pb-6 px-6 border-t">
                  <p className="text-gray-600 ml-8">{item.answer}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
