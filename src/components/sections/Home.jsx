import React from 'react';
import Burbujas from '../../assets/img/burbujas.gif';
import Ordena from '../../assets/img/ordena.png';
import { useLanguage } from '../../context/LanguageContext';
import ScrollReveal from '../ui/ScrollReveal';

const Home = () => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section
      id="home"
      className="min-h-[100dvh] relative flex items-center justify-center px-5 pt-20 pb-14 sm:px-8 transition-colors duration-500 overflow-x-clip"
    >
      <ScrollReveal
        threshold={0.01}
        rootMargin="0px"
        className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[minmax(6.5rem,1fr)_minmax(0,36rem)_minmax(6.5rem,1fr)] items-center gap-6 md:gap-8"
      >
        {/* Decoración izquierda en desktop / inferior en móvil */}
        <div className="order-3 md:order-1 flex justify-center md:self-end md:pb-2">
          <img
            src={Burbujas}
            alt="Two bubbles in pixel art"
            className="pointer-events-none select-none w-16 sm:w-20 md:w-28 lg:w-32 h-auto object-contain opacity-95"
          />
        </div>

        {/* Bloque de texto principal (nunca solapado) */}
        <div className="order-2 md:order-2 text-center z-10 relative mx-auto max-w-2xl">
          <h1 className="text-2xl sm:text-4xl md:text-5xl leading-relaxed sm:leading-[1.7] md:leading-[1.8] font-bold mb-2 text-balance">
            {isEn ? "Hiii!! I'm Belen" : 'Holaa!! Soy Belen'}
          </h1>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 text-text opacity-80">
            {isEn ? 'or june' : 'o june'}
          </h3>

          {isEn ? (
            <div className="space-y-1.5 sm:space-y-2 text-lg sm:text-xl md:text-2xl leading-relaxed">
              <p>a <strong>graphic &amp; multimedia designer</strong></p>
              <p>with a <strong>master&apos;s in interactive design (UX/UI)</strong>,</p>
              <p>based in <strong>Madrid</strong>.</p>
              <p className="pt-3 font-medium text-primary">Nice to meet you :)</p>
            </div>
          ) : (
            <div className="space-y-1.5 sm:space-y-2 text-lg sm:text-xl md:text-2xl leading-relaxed">
              <p>una <strong>diseñadora gráfica y multimedia</strong></p>
              <p>con un <strong>máster en diseño interactivo (UX/UI)</strong>,</p>
              <p>establecida en <strong>Madrid</strong>.</p>
              <p className="pt-3 font-medium text-primary">Encantada de conocerte :)</p>
            </div>
          )}
        </div>

        {/* Decoración derecha en desktop / superior en móvil */}
        <div className="order-1 md:order-3 flex justify-center md:self-start md:pt-2">
          <img
            src={Ordena}
            alt="Old PC computer in pixel art in isometric"
            className="pointer-events-none select-none w-20 sm:w-24 md:w-28 lg:w-32 h-auto object-contain opacity-95"
          />
        </div>
      </ScrollReveal>
    </section>
  );
};

export default Home;