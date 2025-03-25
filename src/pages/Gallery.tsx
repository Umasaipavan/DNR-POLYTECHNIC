
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from 'framer-motion';

// Image gallery data
const galleryImages = [
  { 
    id: 1, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_5617-01.jpg", 
    alt: "Campus Building", 
    category: "campus" 
  },
  { 
    id: 2, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_5642-01.jpg", 
    alt: "Campus View", 
    category: "campus" 
  },
  { 
    id: 3, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/open_air_auditorium.jpg", 
    alt: "Open Air Auditorium", 
    category: "facilities" 
  },
  { 
    id: 4, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/inside_view.jpg", 
    alt: "Inside View", 
    category: "facilities" 
  },
  { 
    id: 5, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/II_floor_side_view.jpg", 
    alt: "Second Floor Side View", 
    category: "facilities" 
  },
  { 
    id: 6, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/III_floor_Inside_view-768x512.jpg", 
    alt: "Third Floor Inside View", 
    category: "facilities" 
  },
  { 
    id: 7, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_1620_01-768x420.jpg", 
    alt: "Campus Building", 
    category: "campus" 
  },
  { 
    id: 8, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_1616_01-768x363.jpg", 
    alt: "Campus Front View", 
    category: "campus" 
  },
  { 
    id: 9, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_1574-768x512.jpg", 
    alt: "Classroom", 
    category: "academics" 
  },
  { 
    id: 10, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_1579-768x512.jpg", 
    alt: "Laboratory", 
    category: "academics" 
  },
  { 
    id: 11, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_1563-768x512.jpg", 
    alt: "Computer Lab", 
    category: "academics" 
  },
  { 
    id: 12, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_1621_01-768x378.jpg", 
    alt: "College Event", 
    category: "events" 
  },
  { 
    id: 13, 
    src: "https://dnrcet.org/web/wp-content/uploads/2024/02/IMG_1624_01-768x512.jpg", 
    alt: "College Function", 
    category: "events" 
  },
  { 
    id: 14, 
    src: "https://dnrcet.org/web/wp-content/uploads/2018/12/DNRCET-1.jpg", 
    alt: "College Building", 
    category: "campus" 
  },
  { 
    id: 15, 
    src: "https://dnrcet.org/web/wp-content/uploads/2018/12/DNRCET-2.jpg", 
    alt: "College Main Block", 
    category: "campus" 
  }
];

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Open lightbox
  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };
  
  // Close lightbox
  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };
  
  // Filter gallery by category
  const filterGallery = (category) => {
    if (category === 'all') {
      return galleryImages;
    }
    return galleryImages.filter(img => img.category === category);
  };

  return (
    <>
      <Navbar />
      
      <div className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center mb-2">Campus Gallery</h1>
          <p className="text-center text-gray-600 mb-10">
            Explore our campus facilities, events, and academic activities through these images
          </p>
          
          <Tabs defaultValue="all" className="mb-10">
            <TabsList className="grid grid-cols-5 max-w-2xl mx-auto">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="campus">Campus</TabsTrigger>
              <TabsTrigger value="facilities">Facilities</TabsTrigger>
              <TabsTrigger value="academics">Academics</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
            </TabsList>
            
            {["all", "campus", "facilities", "academics", "events"].map((category) => (
              <TabsContent key={category} value={category} className="mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filterGallery(category).map((image) => (
                    <motion.div
                      key={image.id}
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden rounded-lg shadow-md cursor-pointer"
                      onClick={() => openLightbox(image)}
                    >
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="w-full h-64 object-cover hover:opacity-90 transition-opacity"
                      />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
      
      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button 
            className="absolute top-4 right-4 text-white text-3xl"
            onClick={closeLightbox}
          >
            &times;
          </button>
          <img 
            src={selectedImage.src} 
            alt={selectedImage.alt} 
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      
      <Footer />
    </>
  );
};

export default GalleryPage;
