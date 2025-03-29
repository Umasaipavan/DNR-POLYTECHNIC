
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import NoticeBoard from "./pages/NoticeBoard";
import CourseDetails from "./pages/CourseDetails";
import FAQ from "./pages/FAQ";
import Achievements from "./pages/Achievements";
import Resources from "./pages/Resources";
import ParentPortal from "./pages/ParentPortal";
import CampusTour from "./pages/CampusTour";
import SocialMedia from "./pages/SocialMedia";
import Newsletter from "./pages/Newsletter";
import Departments from "./pages/Departments";
import Admissions from "./pages/Admissions";
import Gallery from "./pages/Gallery";
import Faculty from "./pages/Faculty";
import AcademicCalendar from "./pages/AcademicCalendar";
import CampusLife from "./pages/CampusLife";
import Facilities from "./pages/Facilities";
import Hostel from "./pages/Hostel";
import Activities from "./pages/Activities";
import Contact from "./pages/Contact";
import StudentPortal from "./pages/StudentPortal";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/notice-board" element={<NoticeBoard />} />
          <Route path="/courses" element={<CourseDetails />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/parent-portal" element={<ParentPortal />} />
          <Route path="/campus-tour" element={<CampusTour />} />
          <Route path="/social-media" element={<SocialMedia />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/academic-calendar" element={<AcademicCalendar />} />
          <Route path="/campus-life" element={<CampusLife />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/hostel" element={<Hostel />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/student-portal" element={<StudentPortal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
