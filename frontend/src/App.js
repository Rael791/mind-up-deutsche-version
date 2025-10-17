import React, { useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet';
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

// Components
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import RecognitionSection from "./components/RecognitionSection";
import PrivilegeSection from "./components/PrivilegeSection";
import VisionSection from "./components/VisionSection";
import ApproachSection from "./components/ApproachSection";
import DomainsSection from "./components/DomainsSection";
import WhyChooseSection from "./components/WhyChooseSection";
import JourneySection from "./components/JourneySection";
import AboutSection from "./components/AboutSection";
import InvestmentSection from "./components/InvestmentSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FirstStepSection from "./components/FirstStepSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Impressum from "./components/Impressum";
import Datenschutz from "./components/Datenschutz";
import AGB from "./components/AGB";
import Widerruf from "./components/Widerruf";
import Cookies from "./components/Cookies";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const { i18n } = useTranslation();

  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
    // Set initial HTML attributes for language and direction
    const currentLang = i18n.language;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    if (currentLang === 'ar') {
      document.body.style.fontFamily = "'Cairo', sans-serif";
    }
  }, [i18n.language]);

  const baseUrl = window.location.origin;

  return (
    <div className="min-h-screen bg-cream-white">
      {/* SEO and hreflang tags */}
      <Helmet>
        <html lang={i18n.language} dir={i18n.language === 'ar' ? 'rtl' : 'ltr'} />
        <link rel="alternate" hrefLang="fr" href={`${baseUrl}?lang=fr`} />
        <link rel="alternate" hrefLang="ar" href={`${baseUrl}?lang=ar`} />
        <link rel="alternate" hrefLang="x-default" href={baseUrl} />
        <meta name="description" content={i18n.language === 'ar' ? 'Mind\'UP من سناء أيت بلا - تدريب حياة للمرأة العربية الحديثة' : 'Mind\'UP by Sanaa Ait Balla - Coaching interculturel pour femmes modernes'} />
      </Helmet>
      
      <Header />
      <main>
        <HeroSection />
        <RecognitionSection />
        <VisionSection />
        <PrivilegeSection />
        <DomainsSection />
        <WhyChooseSection />
        <JourneySection />
        <AboutSection />
        <InvestmentSection />
        <TestimonialsSection />
        <FirstStepSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/agb" element={<AGB />} />
          <Route path="/widerruf" element={<Widerruf />} />
          <Route path="/cookies" element={<Cookies />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;