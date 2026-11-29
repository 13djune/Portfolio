import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/layout/Header';
import ThemeToggle from './components/layout/ThemeToggle';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import Home from './components/sections/Home';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import CustomCursor from './components/ui/CustomCursor';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen w-full overflow-x-clip transition-colors duration-500">
        <CustomCursor />
        <Header />
        <ThemeToggle />
        <main className="w-full lg:pl-20">
          <Home />
          <About id="about" />
          <Projects id="projects" />
          <Contact id="contact" />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </LanguageProvider>
  );
}