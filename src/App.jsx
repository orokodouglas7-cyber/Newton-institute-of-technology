import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './Components/Header/Header'; 
import Home from './Pages/Home.jsx';
import ContactPage from './Pages/Contact.jsx';
import Feepayment from './Pages/UtilNavPages/PayPage/PaymentForm.jsx';
import AboutSection from './Pages/AboutSection.jsx';
import AdmissionsPage from './Pages/AdmissionsPage.jsx';
import NotFound from './Pages/NotFound.jsx';
import Footer from './Components/Footer/Footer';
import Beauty from './Pages/cousres/Beauty.jsx';
import ICT from './Pages/cousres/ICT.jsx';
import Driving from './Pages/cousres/Driving.jsx';
import Technical from './Pages/cousres/Technical.jsx';
import CreativeArts from './Pages/cousres/CreativeArts.jsx';
import BackToTopButton from './Components/Buttons/BackToTopButton.jsx';
import ScrollToTop from './Components/ScrollToTop.jsx';
import PrivacyPolicy from './Components/Footer/FooterPages/PrivacyPolicy';
import TermsOfUse from './Components/Footer/FooterPages/TermsOfUse';
import CookiesPolicy from './Components/Footer/FooterPages/CookiesPolicy';
import FAQs from './Pages/UtilNavPages/FAQs.jsx';
import NewsAndEvents from './Pages/UtilNavPages/NewsAndEvents.jsx';
import StudentOrganizationsPage from "./Pages/UtilNavPages/StudentOrganizationsPage.jsx";
import StudentLife from './Pages/UtilNavPages/StudentLife.jsx';
import AlumniPage from './Pages/UtilNavPages/AlumniPage.jsx';
import TestimonialSection from './Pages/UtilNavPages/TestimonialSection.jsx';
import CampusFacilities from './Pages/UtilNavPages/CampusFacilities.jsx';
import ClubsAndSocieties from './Pages/UtilNavPages/ClubsAndSocieties.jsx';
import BlogPage from './Pages/UtilNavPages/BlogPage.jsx';
import './App.css';
import PaymentForm from './Pages/UtilNavPages/PayPage/PaymentForm.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutSection />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/payment-form" element={<PaymentForm />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/news-and-events" element={<NewsAndEvents />} />
            <Route path="/student-organizations-page" element={<StudentOrganizationsPage />} />
            <Route path="/student-life" element={<StudentLife />} />
            <Route path="/alumni-page" element={<AlumniPage />} />
            <Route path="/testimonial-section" element={<TestimonialSection />} />
            <Route path='/campus-facilities' element={<CampusFacilities />} />
            <Route path='/clubs-and-societies' element={<ClubsAndSocieties />} />
            <Route path='/blog-page' element={<BlogPage />} />
            
            {/* Course Routes */}
            <Route path="/courses/beauty" element={<Beauty />} />
            <Route path="/courses/ict" element={<ICT />} />
            <Route path="/courses/creativearts" element={<CreativeArts />} />
            <Route path="/courses/driving" element={<Driving />} />
            <Route path="/courses/technical" element={<Technical />} />
            
            {/* Policy Pages Routes */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="/cookies-policy" element={<CookiesPolicy />} />
            
            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BackToTopButton />
      </div>
    </Router>
  );
}

export default App;