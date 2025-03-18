
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "What are the admission requirements for diploma programs?",
    answer: "Candidates must have passed 10th standard with minimum 45% marks in Mathematics and Science. Selection is based on merit and entrance examination scores."
  },
  {
    question: "What is the fee structure for different courses?",
    answer: "The fee structure varies by program. Basic diploma courses range from ₹30,000 to ₹45,000 per year, including tuition and laboratory fees. Detailed fee structure is available in the admissions office."
  },
  {
    question: "Are hostel facilities available?",
    answer: "Yes, we provide separate hostel facilities for boys and girls with modern amenities, 24/7 security, and mess facilities. Monthly hostel fees including meals is approximately ₹8,000."
  },
  {
    question: "What is the placement assistance provided?",
    answer: "Our dedicated placement cell organizes campus recruitment drives, provides interview preparation, and maintains strong industry connections. We have achieved 85% placement rate in the previous academic year."
  }
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Frequently Asked Questions" 
        description="Find answers to common questions about admissions, courses, and campus life"
      />
      
      <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default FAQ;
