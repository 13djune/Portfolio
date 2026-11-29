import React from 'react';
import ProjectGrid from './ProjectGrid';
import Planta from '../../assets/img/plantita.gif';
import { useLanguage } from '../../context/LanguageContext';
import ScrollReveal from '../ui/ScrollReveal';

const Projects = () => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="projects" className="min-h-screen flex flex-col items-center px-4 sm:px-6 md:px-8 pt-16 pb-10 md:py-16 my-6 md:my-10 scroll-mt-4">
      <ScrollReveal className="text-center mb-6 sm:mb-10 max-w-3xl mx-auto flex flex-col items-center">
        <img src={Planta} alt="Planta pixel art" className="mx-auto w-20 sm:w-24 md:w-28 h-auto object-contain mb-5 sm:mb-6 pointer-events-none select-none" />
        <h2 className="text-xl sm:text-2xl md:text-3xl leading-relaxed font-bold text-text text-balance">
          {isEn ? 'Take a look at my projects:' : 'Puedes echar un vistazo a mis proyectos:'}
        </h2>
        <p className="mt-3 text-base sm:text-lg text-text opacity-85 max-w-2xl leading-relaxed">
          {isEn ? (
            <>
              A curated selection of <strong>UX/UI design</strong>, <strong>Front-End development</strong>, and{' '}
              <strong>applied AI</strong> projects.
            </>
          ) : (
            <>
              Una selección de trabajos de <strong>diseño UX/UI</strong>, <strong>desarrollo Front-End</strong> e{' '}
              <strong>IA aplicada</strong>.
            </>
          )}
        </p>
      </ScrollReveal>
      <ProjectGrid />
    </section>
  );
};

export default Projects;