
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, CalendarIcon, FileText, ClipboardList, Pencil, CreditCard } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Admissions = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Admissions" 
        description="Join DNR Polytechnic for a bright future in technical education"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="process" className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-flex grid-cols-3 h-auto">
            <TabsTrigger value="process">Admission Process</TabsTrigger>
            <TabsTrigger value="eligibility">Eligibility</TabsTrigger>
            <TabsTrigger value="fees">Fee Structure</TabsTrigger>
          </TabsList>
          
          <TabsContent value="process">
            <Card>
              <CardHeader>
                <CardTitle>Admission Process</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="pt-6">
                      <div className="text-center mb-4">
                        <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Pencil className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-lg font-semibold">Step 1</span>
                      </div>
                      <h3 className="text-center font-medium mb-2">Application Submission</h3>
                      <p className="text-gray-600 text-sm">Complete the online application form with accurate personal and academic details.</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="pt-6">
                      <div className="text-center mb-4">
                        <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                          <ClipboardList className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-lg font-semibold">Step 2</span>
                      </div>
                      <h3 className="text-center font-medium mb-2">Document Verification</h3>
                      <p className="text-gray-600 text-sm">Submit required documents for verification including 10th certificate and ID proof.</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="pt-6">
                      <div className="text-center mb-4">
                        <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                          <CreditCard className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-lg font-semibold">Step 3</span>
                      </div>
                      <h3 className="text-center font-medium mb-2">Fee Payment</h3>
                      <p className="text-gray-600 text-sm">Pay the admission fees to confirm your seat and complete the enrollment process.</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3">Important Dates</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg border">
                      <div className="flex items-start">
                        <CalendarIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Application Start</h4>
                          <p className="text-gray-600">April 15, 2024</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border">
                      <div className="flex items-start">
                        <CalendarIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Application Deadline</h4>
                          <p className="text-gray-600">June 30, 2024</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border">
                      <div className="flex items-start">
                        <CalendarIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Result Declaration</h4>
                          <p className="text-gray-600">July 15, 2024</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border">
                      <div className="flex items-start">
                        <CalendarIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Classes Begin</h4>
                          <p className="text-gray-600">August 1, 2024</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <Button size="lg">Apply Now</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="eligibility">
            <Card>
              <CardHeader>
                <CardTitle>Eligibility Criteria</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold flex items-center mb-3">
                      <GraduationCap className="h-5 w-5 mr-2 text-primary" />
                      Academic Requirements
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>Passed 10th Standard/SSC from a recognized board</li>
                      <li>Minimum 45% aggregate marks in Mathematics and Science (40% for reserved categories)</li>
                      <li>Age limit: 16-25 years as of July 31, 2024</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold flex items-center mb-3">
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      Required Documents
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>10th Standard Mark Sheet and Passing Certificate</li>
                      <li>Transfer Certificate/School Leaving Certificate</li>
                      <li>Caste Certificate (if applicable)</li>
                      <li>Address Proof</li>
                      <li>Passport size photographs (4 copies)</li>
                      <li>Aadhar Card</li>
                    </ul>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h3 className="text-lg font-semibold mb-2">Reservation Policy</h3>
                    <p className="text-gray-600">
                      Seats are reserved for candidates belonging to SC, ST, OBC, and Physically Challenged categories as per government norms. Candidates applying under reserved categories must submit relevant certificates.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="fees">
            <Card>
              <CardHeader>
                <CardTitle>Fee Structure (2024-25)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-primary/10">
                          <th className="border p-3 text-left">Particulars</th>
                          <th className="border p-3 text-left">Regular Diploma (₹)</th>
                          <th className="border p-3 text-left">Self-Financing Diploma (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-3 font-medium">Tuition Fee (per annum)</td>
                          <td className="border p-3">35,000</td>
                          <td className="border p-3">45,000</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border p-3 font-medium">Development Fee (per annum)</td>
                          <td className="border p-3">5,000</td>
                          <td className="border p-3">7,500</td>
                        </tr>
                        <tr>
                          <td className="border p-3 font-medium">Laboratory Fee (per annum)</td>
                          <td className="border p-3">8,000</td>
                          <td className="border p-3">10,000</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border p-3 font-medium">Library & Computer Fee (per annum)</td>
                          <td className="border p-3">5,000</td>
                          <td className="border p-3">6,500</td>
                        </tr>
                        <tr className="bg-primary/5 font-medium">
                          <td className="border p-3">Total (per annum)</td>
                          <td className="border p-3">53,000</td>
                          <td className="border p-3">69,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Other Fees (One Time Payment)</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>Admission Fee: ₹5,000</li>
                      <li>Caution Deposit (Refundable): ₹2,000</li>
                      <li>Uniform Fee: ₹3,500</li>
                      <li>ID Card Fee: ₹250</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Hostel Fees (Optional)</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>Hostel Fee: ₹35,000 per annum</li>
                      <li>Mess Fee: ₹45,000 per annum</li>
                      <li>Hostel Caution Deposit (Refundable): ₹5,000</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h3 className="text-lg font-semibold mb-2">Scholarships</h3>
                    <p className="text-gray-600 mb-3">
                      Various government and institutional scholarships are available for meritorious students and those from economically weaker sections. Contact the admissions office for more details.
                    </p>
                    <Button variant="outline" size="sm">Scholarship Details</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admissions;
