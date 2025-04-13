
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const hostelInfo = [
  {
    name: "Boys' Hostel",
    capacity: "300 students",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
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
  image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
  details: [
    "Breakfast, lunch, and dinner are provided seven days a week",
    "Menu is planned by nutrition experts",
    "Special meals for students with dietary restrictions",
    "Hygienic preparation and serving conditions",
    "Periodic feedback system to improve food quality"
  ]
};

const hostelGallery = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    title: "Modern Dorm Room"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    title: "Common Study Area"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    title: "Recreation Room"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1520277739336-7bf67edfa768?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    title: "Hostel Corridor"
  }
];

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
          <Tabs defaultValue="hostels" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="hostels">Our Hostels</TabsTrigger>
              <TabsTrigger value="facilities">Dining & Facilities</TabsTrigger>
              <TabsTrigger value="gallery">Hostel Gallery</TabsTrigger>
            </TabsList>
            
            <TabsContent value="hostels" className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                {hostelInfo.map((hostel) => (
                  <Card key={hostel.name} className="hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                    <div className="h-64 overflow-hidden">
                      <img 
                        src={hostel.image} 
                        alt={hostel.name} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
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
            </TabsContent>
            
            <TabsContent value="facilities" className="pt-6">
              <Card className="hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={mealInfo.image} 
                    alt={mealInfo.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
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
              
              <div className="mt-8 bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 text-blue-800">Additional Facilities</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">24/7 Medical Support</h4>
                    <p className="text-gray-600">A medical room with first aid facilities and on-call doctor service is available for emergencies.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Sports Facilities</h4>
                    <p className="text-gray-600">Indoor games, gymnasium, and outdoor sports fields are accessible to hostel residents.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Study Rooms</h4>
                    <p className="text-gray-600">Dedicated quiet study spaces with proper lighting and furniture for academic activities.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">24/7 Security</h4>
                    <p className="text-gray-600">CCTV surveillance, security personnel, and biometric entry system ensure student safety.</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="gallery" className="pt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {hostelGallery.map((item) => (
                  <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-md">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <p className="text-white font-medium p-4">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Hostel;
