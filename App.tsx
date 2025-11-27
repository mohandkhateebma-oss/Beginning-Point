import React, { useState, useEffect } from 'react';
import { Section, Language } from './types';
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import PackagesSection from './components/PackagesSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BackgroundAnimation from './components/BackgroundAnimation';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('about');
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return <AboutSection lang={language} />;
      case 'services':
        return <ServicesSection lang={language} />;
      case 'case-studies':
        return <CaseStudiesSection lang={language} />;
      case 'packages':
        return <PackagesSection lang={language} />;
      case 'testimonials':
        return <TestimonialsSection lang={language} />;
      case 'contact':
        return <ContactSection lang={language} />;
      default:
        return <AboutSection lang={language} />;
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-x-hidden">
      <BackgroundAnimation />
      
      {/* Wrap content in relative and z-10 to sit above the background animation */}
      <div className="relative z-10 flex flex-col flex-grow">
        <Header 
            activeSection={activeSection} 
            onSectionChange={setActiveSection}
            lang={language}
            onLanguageChange={setLanguage}
        />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {renderSection()}
        </main>
        <Footer lang={language} />
      </div>
    </div>
  );
};

export default App;