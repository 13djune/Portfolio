import React from 'react';
import Cerezas from '../../assets/img/cerezas.gif';
import { useLanguage } from '../../context/LanguageContext';
import ScrollReveal from '../ui/ScrollReveal';

const Footer = () => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <footer className="mt-12 md:mt-20 border-t border-black/10 dark:border-white/10 py-12 md:py-16 px-4 sm:px-6 lg:pl-20">
      <ScrollReveal className="max-w-3xl mx-auto flex flex-col items-center justify-center gap-6 text-center">
        <div className="text-text space-y-2.5 text-base sm:text-lg">
          <p>
            {isEn
              ? "Let's work together to create something unforgettable!"
              : '¡Trabajemos juntos para crear algo inolvidable!'}
          </p>
          <p>
            {isEn
              ? 'This entire website is coded by me (with React) <3'
              : 'Toda esta web está programada por mí (con React) <3'}
          </p>
          <p className="opacity-80">
            Belén (June) Castillo · {isEn ? 'updated' : 'actualizado'} {new Date().getFullYear()} ©
          </p>
          <p className="text-sm sm:text-base opacity-80">
            Pixel art:{' '}
            <a
              id="marina"
              href="https://marinamartinprieto.cargo.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Marina Martín (Concept Artist)
            </a>
          </p>
        </div>
        <img
          src={Cerezas}
          alt="Cherries in pixel art moving"
          className="cereza w-20 sm:w-24 md:w-28 h-auto shrink-0 object-contain pointer-events-none select-none"
        />
      </ScrollReveal>
    </footer>
  );
};

export default Footer;