import React, { useState, useEffect } from 'react';
import ContactSocials from '../ui/ContactSocials';
import DrawAquarium from '../ui/DrawAquarium';
import { useLanguage } from '../../context/LanguageContext';
import ScrollReveal from '../ui/ScrollReveal';

import Corazon from '../../assets/img/corazon.gif';
const Contact = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  useEffect(() => {
    // Detectar el modo oscuro del sistema
    const checkDarkMode = () => {
      if (typeof window !== 'undefined') {
        const isDark = document.documentElement.classList.contains('dark');
        setIsDarkMode(isDark);
      }
    };

    checkDarkMode();
    
    // Observar cambios en la clase dark
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkDarkMode();
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      className={`min-h-screen flex flex-col items-center px-3 sm:px-6 md:px-8 pt-16 pb-10 md:py-16 my-6 md:my-10 scroll-mt-4 ${
        isDarkMode ? 'dark-mode' : ''
      }`}
    >
      <ScrollReveal className="text-center mb-6 sm:mb-8 max-w-3xl mx-auto flex flex-col items-center">
        <img
          src={Corazon}
          alt="Crystal heart in pixel art filling up"
          className="cora mx-auto w-20 h-20 sm:w-28 sm:h-28 object-contain mb-5 sm:mb-6 pointer-events-none select-none"
        />
        <h2 className="relative flex justify-center text-xl sm:text-2xl md:text-3xl leading-relaxed text-balance">
          {isEn ? 'Get in touch with me:' : 'Ponte en contacto conmigo:'}
        </h2>
        <p className="mt-3 text-base sm:text-lg text-text opacity-85 max-w-xl leading-relaxed">
          {isEn ? (
            <>
              Open to new <strong>creative projects</strong>,{' '}
              <strong>web design</strong> collaborations, and any ideas you&apos;d like to share.
            </>
          ) : (
            <>
              Abierta a nuevos <strong>proyectos creativos</strong>, colaboraciones en{' '}
              <strong>diseño web</strong> y cualquier idea que quieras compartir.
            </>
          )}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={1} className="w-full flex justify-center">
        <ContactSocials />
      </ScrollReveal>

      <ScrollReveal delay={1} className="w-full mt-10 sm:mt-14">
        <DrawAquarium />
      </ScrollReveal>
    </section>
  );
};

export default Contact;