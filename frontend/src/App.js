import React, { useEffect } from "react";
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

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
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
  }, []);

  return (
    <div className="min-h-screen bg-cream-white">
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
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;