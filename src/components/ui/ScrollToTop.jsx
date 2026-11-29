import React, { useState, useEffect } from 'react';
import { ArrowUpIcon } from '../icons/Pixelarticons';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (typeof window !== 'undefined' && window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {isVisible && (
        <button
          type="button"
          onClick={scrollToTop}
          className="pixelbutton !p-0 !m-0 w-12 h-12 !rounded-full bg-primary text-background flex items-center justify-center hover:bg-opacity-90 transition-all duration-200"
          aria-label="Volver arriba"
        >
          <ArrowUpIcon />
        </button>
      )}
    </div>
  );
};

export default ScrollToTop;