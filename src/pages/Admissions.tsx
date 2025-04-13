import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import ApplicationForm from '@/components/ApplicationForm';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, CalendarIcon, FileText, ClipboardList, Pencil, CreditCard, BookOpen, CheckCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from '@/hooks/use-toast';

const Admissions = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [activeTab, setActiveTab] = useState("process");
  const { toast } = useToast();
  
  const handleNextStep = () => {
    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast({
        title: `Step ${activeStep} completed`,
        description: `Moving to Step ${activeStep + 1} of the admission process.`,
      });
    }
  };
  
  const handlePrevStep = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTabChange = (value) => {
    setActiveTab(value);
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Admissions" 
        description="Join DNR Polytechnic for a bright future in technical education"
      />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue={activeTab} value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-flex grid-cols-3 h-auto">
            <TabsTrigger value="process">Admission Process</TabsTrigger>
            <TabsTrigger value="eligibility">Eligibility</TabsTrigger>
            <TabsTrigger value="fees">Fee Structure</TabsTrigger>
            <TabsTrigger value="application">Apply Now</TabsTrigger>
          </TabsList>
          
          <TabsContent value="process">
            <Card>
              <CardHeader>
                <CardTitle>Admission Process</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-primary/5 border-primary/20 relative">
                    <div className="absolute top-0 right-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center -mt-3 -mr-3">
                      1
                    </div>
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
                  
                  <Card className="bg-primary/5 border-primary/20 relative">
                    <div className="absolute top-0 right-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center -mt-3 -mr-3">
                      2
                    </div>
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
                  
                  <Card className="bg-primary/5 border-primary/20 relative">
                    <div className="absolute top-0 right-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center -mt-3 -mr-3">
                      3
                    </div>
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
                  <Button size="lg" onClick={() => setActiveTab("application")}>
                    Apply Now
                  </Button>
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
          
          <TabsContent value="application">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Online Application Process</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                      {activeStep}
                    </div>
                    <h3 className="text-lg font-medium">
                      {activeStep === 1 && "Personal Information"}
                      {activeStep === 2 && "Document Upload"}
                      {activeStep === 3 && "Fee Payment"}
                      {activeStep === 4 && "Application Complete"}
                    </h3>
                  </div>
                  
                  <div className="w-full bg-gray-200 h-2 rounded-full mb-8">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${(activeStep / 4) * 100}%` }}
                    ></div>
                  </div>
                  
                  {activeStep === 1 && (
                    <div className="max-w-3xl mx-auto">
                      <ApplicationForm />
                      
                      <div className="flex justify-end mt-6">
                        <Button onClick={handleNextStep}>Continue to Document Upload</Button>
                      </div>
                    </div>
                  )}
                  
                  {activeStep === 2 && (
                    <div className="max-w-3xl mx-auto">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-xl">Upload Required Documents</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-6">
                            <div className="grid gap-6 md:grid-cols-2">
                              <div className="space-y-2">
                                <label className="block text-sm font-medium">10th Mark Sheet</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50">
                                  <BookOpen className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
                                  <p className="text-xs text-gray-500 mt-1">PDF or JPG (Max 2MB)</p>
                                </div>
                              </div>
                              
                              <div className="space-y-2">
                                <label className="block text-sm font-medium">ID Proof (Aadhar Card)</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50">
                                  <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
                                  <p className="text-xs text-gray-500 mt-1">PDF or JPG (Max 2MB)</p>
                                </div>
                              </div>
                              
                              <div className="space-y-2">
                                <label className="block text-sm font-medium">Passport Size Photo</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50">
                                  <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
                                  <p className="text-xs text-gray-500 mt-1">JPG only (Max 1MB)</p>
                                </div>
                              </div>
                              
                              <div className="space-y-2">
                                <label className="block text-sm font-medium">Transfer Certificate</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50">
                                  <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                  <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
                                  <p className="text-xs text-gray-500 mt-1">PDF or JPG (Max 2MB)</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200">
                              <p className="text-sm text-yellow-800">
                                All documents must be clear and readable. Original documents will be verified at the time of admission.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={handlePrevStep}>Back</Button>
                        <Button onClick={handleNextStep}>Continue to Payment</Button>
                      </div>
                    </div>
                  )}
                  
                  {activeStep === 3 && (
                    <div className="max-w-3xl mx-auto">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-xl">Fee Payment</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-6">
                            <div className="bg-gray-50 p-4 rounded-md border">
                              <h4 className="font-medium mb-2">Application Details</h4>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-500">Application ID</p>
                                  <p className="font-medium">DNR-2024-7865</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Name</p>
                                  <p className="font-medium">Rajesh Kumar</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Course</p>
                                  <p className="font-medium">Computer Science Engineering</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Email</p>
                                  <p className="font-medium">rajesh@example.com</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="border rounded-md">
                              <div className="p-4 border-b">
                                <h4 className="font-medium">Fee Details</h4>
                              </div>
                              <div className="p-4 space-y-3">
                                <div className="flex justify-between">
                                  <span>Application Fee</span>
                                  <span>₹1,000</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Processing Fee</span>
                                  <span>₹200</span>
                                </div>
                                <div className="flex justify-between font-medium border-t pt-2 mt-2">
                                  <span>Total Amount</span>
                                  <span>₹1,200</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="border rounded-md p-4">
                              <h4 className="font-medium mb-3">Payment Method</h4>
                              <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                  <input type="radio" id="card" name="payment" className="h-4 w-4 text-primary" checked />
                                  <label htmlFor="card">Credit/Debit Card</label>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="radio" id="upi" name="payment" className="h-4 w-4 text-primary" />
                                  <label htmlFor="upi">UPI</label>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <input type="radio" id="netbanking" name="payment" className="h-4 w-4 text-primary" />
                                  <label htmlFor="netbanking">Net Banking</label>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={handlePrevStep}>Back</Button>
                        <Button onClick={handleNextStep}>Complete Payment</Button>
                      </div>
                    </div>
                  )}
                  
                  {activeStep === 4 && (
                    <div className="max-w-3xl mx-auto text-center">
                      <div className="bg-green-50 rounded-full p-6 inline-block mb-6">
                        <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
                      </div>
                      <h3 className="text-2xl font-bold text-green-700 mb-2">Application Submitted Successfully!</h3>
                      <p className="text-gray-600 mb-6">
                        Your application has been received. Application ID: <span className="font-medium">DNR-2024-7865</span>
                      </p>
                      
                      <Card className="mb-6">
                        <CardContent className="p-6">
                          <div className="text-left space-y-4">
                            <div>
                              <h4 className="font-medium text-gray-900">Next Steps:</h4>
                              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                                <li>You will receive an email confirmation with your application details.</li>
                                <li>Our admissions team will review your application and documents.</li>
                                <li>You'll be notified about document verification and entrance test (if applicable).</li>
                                <li>Final admission will be confirmed after document verification.</li>
                              </ul>
                            </div>
                            
                            <div className="pb-4 border-b">
                              <h4 className="font-medium text-gray-900">Important Dates:</h4>
                              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                                <li>Document Verification: Within 7 working days</li>
                                <li>Entrance Test (if applicable): July 5, 2024</li>
                                <li>Final Admission List: July 15, 2024</li>
                              </ul>
                            </div>
                            
                            <div className="flex items-center pt-2">
                              <div className="bg-blue-100 p-2 rounded-full mr-3">
                                <FileText className="h-5 w-5 text-blue-600" />
                              </div>
                              <div>
                                <p className="text-gray-900 font-medium">For any queries, please contact:</p>
                                <p className="text-gray-600">admissions@dnrpolytechnic.edu | +91 98765 43210</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <div className="flex flex-wrap justify-center gap-4">
                        <Button variant="outline" onClick={() => window.print()}>
                          Print Application
                        </Button>
                        <Button asChild>
                          <Link to="/">Back to Home</Link>
                        </Button>
                      </div>
                    </div>
                  )}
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
