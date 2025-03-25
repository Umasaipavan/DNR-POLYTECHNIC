
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const hostelInfo = [
  {
    name: "Boys' Hostel",
    capacity: "300 students",
    features: [
      "Well-furnished rooms with individual study tables",
      "24/7 security and surveillance",
      "Common room with TV and indoor games",
      "High-speed Wi-Fi connectivity",
      "Clean and hygienic washrooms",
      "Regular water and power supply with backup",
      "Laundry facilities"
    ]
  },
  {
    name: "Girls' Hostel",
    capacity: "250 students",
    features: [
      "Spacious and well-ventilated rooms",
      "24/7 security with female wardens",
      "Recreation area with indoor games",
      "High-speed internet access",
      "Hygienic washrooms and bath facilities",
      "Power backup",
      "In-house laundry services"
    ]
  }
];

const mealInfo = {
  title: "Mess Facilities",
  description: "Our hostels provide nutritious and balanced meals in a clean and spacious dining area.",
  details: [
    "Breakfast, lunch, and dinner are provided seven days a week",
    "Menu is planned by nutrition experts",
    "Special meals for students with dietary restrictions",
    "Hygienic preparation and serving conditions",
    "Periodic feedback system to improve food quality"
  ]
};

const Hostel = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <PageHeader 
          title="Hostel Accommodation" 
          description="Comfortable, safe, and conducive living environments for our students"
        />
        
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Our Hostels</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {hostelInfo.map((hostel) => (
                <Card key={hostel.name} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle>{hostel.name}</CardTitle>
                    <CardDescription>Capacity: {hostel.capacity}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h3 className="font-semibold mb-2">Features:</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      {hostel.features.map((feature, index) => (
                        <li key={index} className="text-gray-600">{feature}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle>{mealInfo.title}</CardTitle>
                <CardDescription>{mealInfo.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-1">
                  {mealInfo.details.map((detail, index) => (
                    <li key={index} className="text-gray-600">{detail}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Hostel;
