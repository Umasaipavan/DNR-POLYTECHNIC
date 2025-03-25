
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <PageHeader 
          title="Contact Us" 
          description="Get in touch with DNR Polytechnic"
        />
        
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <div className="space-y-4">
                <p className="flex flex-col">
                  <span className="text-gray-700 font-medium">Address:</span>
                  <span className="text-gray-600">
                    DNR Polytechnic College,<br />
                    123 Education Street,<br />
                    Polytechnic District,<br />
                    State - 500001
                  </span>
                </p>
                <p className="flex flex-col">
                  <span className="text-gray-700 font-medium">Phone:</span>
                  <span className="text-gray-600">+91 98765 43210</span>
                </p>
                <p className="flex flex-col">
                  <span className="text-gray-700 font-medium">Email:</span>
                  <span className="text-gray-600">info@dnrpolytechnic.edu</span>
                </p>
                <p className="flex flex-col">
                  <span className="text-gray-700 font-medium">Working Hours:</span>
                  <span className="text-gray-600">Monday to Friday: 9:00 AM - 5:00 PM</span>
                  <span className="text-gray-600">Saturday: 9:00 AM - 1:00 PM</span>
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-4">Send us a Message</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Your email"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Subject"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Your message"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
