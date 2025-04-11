
import { Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Faculty from './pages/Faculty';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NoticeBoard from './pages/NoticeBoard';
import NotFound from './pages/NotFound';
import Achievements from './pages/Achievements';
import Departments from './pages/Departments';
import Facilities from './pages/Facilities';
import FAQ from './pages/FAQ';
import Hostel from './pages/Hostel';
import Newsletter from './pages/Newsletter';
import Resources from './pages/Resources';
import SocialMedia from './pages/SocialMedia';
import AcademicCalendar from './pages/AcademicCalendar';
import CampusLife from './pages/CampusLife';
import Activities from './pages/Activities';
import ParentPortal from './pages/ParentPortal';
import StudentPortal from './pages/StudentPortal';
import CampusTour from './pages/CampusTour';
import { Helmet, HelmetProvider } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import './App.css';

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>DNR Polytechnic | Leading Technical Education Institute</title>
        <meta 
          name="description" 
          content="DNR Polytechnic offers high-quality technical education with state-of-the-art facilities, industry connections, and experienced faculty."
        />
        <meta name="theme-color" content="#2563EB" />
      </Helmet>
      
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/notice-board" element={<NoticeBoard />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/hostel" element={<Hostel />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/social-media" element={<SocialMedia />} />
        <Route path="/academic-calendar" element={<AcademicCalendar />} />
        <Route path="/campus-life" element={<CampusLife />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/parent-portal" element={<ParentPortal />} />
        <Route path="/student-portal" element={<StudentPortal />} />
        <Route path="/campus-tour" element={<CampusTour />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      
      <Toaster />
    </HelmetProvider>
  );
}

export default App;
