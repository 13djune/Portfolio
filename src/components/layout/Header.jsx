import React, { useState, useEffect, useRef, useCallback } from 'react';
import '../../index.css';
import { useLanguage } from '../../context/LanguageContext';

const menuItems = [
  { id: 'about', label: { es: 'Sobre mí', en: 'About me' }, icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Music-Headphones-Human--Streamline-Pixel" height="24" width="24" className='fill-current'>
    <desc>Music Headphones Human Streamline Icon: https://streamlinehq.com</desc>
    <title>music-headphones-human</title>
    <g>
      <path d="M22.28625 9.71625h1.1400000000000001v4.5675h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="m7.428749999999999 9.71625 1.1400000000000001 0 0 -1.1475 1.1475 0 0 -1.1400000000000001 4.5675 0 0 1.1400000000000001 1.1475 0 0 -1.1400000000000001 3.4275 0 0 1.1400000000000001 1.1400000000000001 0 0 9.1425 1.1475 0 0 -2.2800000000000002 1.1400000000000001 0 0 -1.1475 -1.1400000000000001 0 0 -4.5675 1.1400000000000001 0 0 -1.1475 -1.1400000000000001 0 0 -4.5675 -1.1475 0 0 1.1400000000000001 -1.1400000000000001 0 0 -1.1400000000000001 -2.2874999999999996 0 0 -1.1475 -8.0025 0 0 1.1475 -1.1400000000000001 0 0 1.1400000000000001 -1.1400000000000001 0 0 2.2874999999999996 -1.1475 0 0 -3.4275 -1.1400000000000001 0 0 3.4275 -1.1400000000000001 0 0 1.1400000000000001 4.5675 0 0 1.1475z" strokeWidth="0.75"></path>
      <path d="M18.85875 17.71125h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M18.85875 2.8537500000000002h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M17.71125 15.431249999999999h1.1475v1.1400000000000001h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M17.71125 11.99625h1.1475v2.2874999999999996h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M17.71125 1.71375h1.1475v1.1400000000000001h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M8.568750000000001 18.85875V21.15h-2.2800000000000002v1.1400000000000001h-2.2874999999999996v1.1400000000000001h18.285v-1.1400000000000001h-2.2874999999999996V21.15h-2.2874999999999996v-1.1475h1.1475v-1.1400000000000001Zm8.0025 3.4275h-4.5675V21.15h-2.2874999999999996v-1.1475H16.575000000000003Z" strokeWidth="0.75"></path>
      <path d="M14.283750000000001 16.57125h3.4275v1.1400000000000001h-3.4275Z" strokeWidth="0.75"></path>
      <path d="M13.143749999999999 15.431249999999999h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M12.00375 11.99625h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M12.00375 8.568750000000001h2.2800000000000002v1.1475h-2.2800000000000002Z" strokeWidth="0.75"></path>
      <path d="M8.568750000000001 9.71625h1.1475v4.5675h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M7.428749999999999 0.57375h10.2825v1.1400000000000001H7.428749999999999Z" strokeWidth="0.75"></path>
      <path d="M7.428749999999999 17.71125h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M7.428749999999999 14.283750000000001h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="m2.86125 15.431249999999999 0 1.1400000000000001 3.4275 0 0 1.1400000000000001 1.1400000000000001 0 0 -2.2800000000000002 -4.5675 0z" strokeWidth="0.75"></path>
      <path d="M6.28875 1.71375h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M5.14125 2.8537500000000002h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M4.00125 9.71625h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M2.86125 10.85625h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M1.71375 14.283750000000001h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M1.71375 8.568750000000001h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M0.57375 9.71625h1.1400000000000001v4.5675H0.57375Z" strokeWidth="0.75"></path>
    </g>
  </svg> },
  { id: 'projects', label: { es: 'Proyectos', en: 'Projects' }, icon:<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Video-Movies-Vintage-Tv-2--Streamline-Pixel" className='fill-current' height="24" width="24">
    <desc>Video Movies Vintage Tv 2 Streamline Icon: https://streamlinehq.com</desc>
    <title>video-movies-vintage-tv-2</title>
    <g>
      <path d="M22.86 1.1400000000000001H24v14.857499999999998h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="m1.1475 15.997499999999999 0 1.1475 3.4275 0 0 2.2800000000000002 1.1400000000000001 0 0 -2.2800000000000002 1.1400000000000001 0 0 2.2800000000000002 1.1475 0 0 -2.2800000000000002 7.995 0 0 2.2800000000000002 1.1475 0 0 -2.2800000000000002 1.1400000000000001 0 0 2.2800000000000002 1.1475 0 0 -2.2800000000000002 3.4275 0 0 -1.1475 -21.7125 0z" strokeWidth="0.75"></path>
      <path d="m19.4325 22.8525 -1.1475 0 0 1.1475 2.2874999999999996 0 0 -4.574999999999999 -1.1400000000000001 0 0 3.4275z" strokeWidth="0.75"></path>
      <path d="M18.285 13.71h3.4275v1.1475h-3.4275Z" strokeWidth="0.75"></path>
      <path d="M18.285 11.43h3.4275v1.1400000000000001h-3.4275Z" strokeWidth="0.75"></path>
      <path d="M18.285 6.855v3.4275h3.4275V6.855Zm2.2874999999999996 2.2874999999999996h-1.1400000000000001v-1.1475h1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M18.285 2.2874999999999996v3.4275h3.4275V2.2874999999999996Zm2.2874999999999996 2.2800000000000002h-1.1400000000000001V3.4275h1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M17.145 19.424999999999997h1.1400000000000001v3.4275h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M15.997499999999999 3.4275h-1.1400000000000001V2.2874999999999996H4.574999999999999v1.1400000000000001H3.4275v1.1400000000000001H2.2874999999999996v8.0025h1.1400000000000001v1.1400000000000001H4.574999999999999v1.1475h10.2825v-1.1475h1.1400000000000001v-1.1400000000000001h1.1475V4.5675h-1.1475Zm0 4.5675h-1.1400000000000001V6.855h-1.1400000000000001V5.715h-1.1475v1.1400000000000001h-1.1400000000000001v1.1400000000000001h-1.1400000000000001v1.1475h-1.1475v-1.1475h-1.1400000000000001v2.2874999999999996h1.1400000000000001v1.1475h1.1475v-1.1475h1.1400000000000001v-1.1400000000000001h1.1400000000000001v-1.1475h1.1475v1.1475h1.1400000000000001v1.1400000000000001h1.1400000000000001v1.1475h-1.1400000000000001v-1.1475h-1.1400000000000001v-1.1400000000000001h-1.1475v1.1400000000000001h-1.1400000000000001v1.1475h-1.1400000000000001v1.1400000000000001h-1.1475v-1.1400000000000001h-1.1400000000000001v-1.1475H6.855v-2.2874999999999996H5.715v1.1475H4.574999999999999v1.1400000000000001H3.4275v-1.1400000000000001H4.574999999999999v-1.1475h1.1400000000000001V6.855h1.1400000000000001V4.5675H5.715v1.1475H4.574999999999999v1.1400000000000001H3.4275V5.715H4.574999999999999V4.5675h1.1400000000000001V3.4275h1.1400000000000001v1.1400000000000001h1.1475v2.2874999999999996h1.1400000000000001v1.1400000000000001h1.1475V6.855h1.1400000000000001V5.715h1.1400000000000001V4.5675h1.1475v1.1475h1.1400000000000001v1.1400000000000001h1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M6.855 6.855h1.1475v1.1400000000000001H6.855Z" strokeWidth="0.75"></path>
      <path d="M5.715 19.424999999999997h1.1400000000000001v3.4275H5.715Z" strokeWidth="0.75"></path>
      <path d="m4.574999999999999 19.424999999999997 -1.1475 0 0 4.574999999999999 2.2874999999999996 0 0 -1.1475 -1.1400000000000001 0 0 -3.4275z" strokeWidth="0.75"></path>
      <path d="m1.1475 2.2874999999999996 1.1400000000000001 0 0 -1.1475 20.572499999999998 0 0 -1.1400000000000001L1.1475 0l0 1.1400000000000001 -1.1475 0 0 14.857499999999998 1.1475 0 0 -13.71z" strokeWidth="0.75"></path>
    </g>
  </svg> },
  { id: 'contact', label: { es: 'Contacto', en: 'Contact' }, icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Mobile-Phone--Streamline-Pixel" className='fill-current' height="24" width="24">
    <desc>Mobile Phone Streamline Icon: https://streamlinehq.com</desc>
    <title>mobile-phone</title>
    <g>
      <path d="M17.715 4.5675h1.1400000000000001v18.285h-1.1400000000000001Z" strokeWidth="0.75"></path>
      <path d="M6.285 22.8525h11.43V24H6.285Z" strokeWidth="0.75"></path>
      <path d="M15.4275 15.997499999999999h1.1475v1.1400000000000001h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M15.4275 13.71h1.1475v1.1400000000000001h-1.1475Z" strokeWidth="0.75"></path>
      <path d="M14.287500000000001 20.565h2.2874999999999996v1.1475h-2.2874999999999996Z" strokeWidth="0.75"></path>
      <path d="M14.287500000000001 18.285h2.2874999999999996v1.1400000000000001h-2.2874999999999996Z" strokeWidth="0.75"></path>
      <path d="M7.4325 5.7075000000000005v6.862500000000001H16.575000000000003V5.7075000000000005Zm5.715 2.2874999999999996H12v1.1475h-1.1400000000000001v1.1400000000000001h-1.1475v1.1400000000000001h-1.1400000000000001V6.855h4.574999999999999Z" strokeWidth="0.75"></path>
      <path d="m14.287500000000001 14.850000000000001 -1.1400000000000001 0 0 -1.1400000000000001 -2.2874999999999996 0 0 1.1400000000000001 -1.1475 0 0 1.1475 1.1475 0 0 1.1400000000000001 2.2874999999999996 0 0 -1.1400000000000001 1.1400000000000001 0 0 -1.1475z" strokeWidth="0.75"></path>
      <path d="M10.86 20.565h2.2874999999999996v1.1475h-2.2874999999999996Z" strokeWidth="0.75"></path>
      <path d="M10.86 18.285h2.2874999999999996v1.1400000000000001h-2.2874999999999996Z" strokeWidth="0.75"></path>
      <path d="M7.4325 20.565h2.2800000000000002v1.1475H7.4325Z" strokeWidth="0.75"></path>
      <path d="M7.4325 18.285h2.2800000000000002v1.1400000000000001H7.4325Z" strokeWidth="0.75"></path>
      <path d="M7.4325 15.997499999999999h1.1400000000000001v1.1400000000000001H7.4325Z" strokeWidth="0.75"></path>
      <path d="M7.4325 13.71h1.1400000000000001v1.1400000000000001H7.4325Z" strokeWidth="0.75"></path>
      <path d="M6.285 0h1.1475v1.1400000000000001H6.285Z" strokeWidth="0.75"></path>
      <path d="m6.285 4.5675 11.43 0 0 -1.1400000000000001 -9.1425 0 0 -2.2874999999999996 -1.1400000000000001 0 0 2.2874999999999996 -1.1475 0 0 -2.2874999999999996 -1.1400000000000001 0 0 21.7125 1.1400000000000001 0 0 -18.285z" strokeWidth="0.75"></path>
    </g>
  </svg> },
];

const Sidebar = () => {
    const { lang } = useLanguage();
    const [active, setActive] = useState('about');
    const [menuOpen, setMenuOpen] = useState(false);
    const [showLabels, setShowLabels] = useState(false);

    const activeRef = useRef(active);
    const observerRef = useRef(null);
    const retryTimeoutRef = useRef(null);
  
    useEffect(() => {
      activeRef.current = active;
    }, [active]);
  
    const findSections = () =>
      menuItems.map(({ id }) => ({ id, el: document.getElementById(id) })).filter((s) => s.el);
  
    const initObserver = useCallback(() => {
      const sections = findSections().map((s) => s.el);
      if (!sections.length) return false;
  
      const detectionOffset = 100;
      const options = {
        rootMargin: `-${detectionOffset}px 0px -50% 0px`,
        threshold: 0,
      };
  
      const observer = new IntersectionObserver((entries) => {
        let bestMatchId = null;
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length > 0) {
          const sorted = intersecting.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          bestMatchId = sorted[sorted.length - 1].target.id;
        }
        if (window.scrollY < 5) bestMatchId = menuItems[0].id;
        if (bestMatchId && bestMatchId !== activeRef.current) {
          setActive(bestMatchId);
        }
      }, options);
  
      sections.forEach((s) => observer.observe(s));
      observerRef.current = observer;
      return true;
    }, []);
  
    useEffect(() => {
      let clean = false;
      if (window.scrollY < 5) setActive('about');
  
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
  
      const started = initObserver();
      if (!started) {
        retryTimeoutRef.current = setTimeout(() => {
          if (!clean) initObserver();
        }, 500);
      }
  
      return () => {
        clean = true;
        if (observerRef.current) observerRef.current.disconnect();
        if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
      };
    }, [initObserver]);
  
    return (
      <>
        {/* ----------------------------- */}
        {/* 1. VERSIÓN MÓVIL / TABLET     */}
        {/* ----------------------------- */}
        {menuOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        <nav
          className="gooey-sidebar lg:hidden"
          aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}
        >
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen
                ? lang === 'es' ? 'Cerrar menú' : 'Close menu'
                : lang === 'es' ? 'Abrir menú' : 'Open menu'
            }
            className={`w-12 h-12 rounded-full border-2 border-accent flex items-center justify-center shadow-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              menuOpen
                ? 'bg-accent text-[#062016]'
                : 'bg-background text-text hover:bg-accent hover:text-[#062016]'
            }`}
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                <path fill="currentColor" d="M5 5h2v2H5zm4 4H7V7h2zm2 2H9V9h2zm2 0h-2v2H9v2H7v2H5v2h2v-2h2v-2h2v-2h2v2h2v2h2v2h2v-2h-2v-2h-2v-2h-2zm2-2v2h-2V9zm2-2v2h-2V7zm0 0V5h2v2z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                <path fill="currentColor" d="M4 6h16v2H4zm0 5h16v2H4zm16 5H4v2h16z" />
              </svg>
            )}
          </button>

          <div
            className={`mt-2.5 p-2 rounded-2xl border-2 border-accent bg-background shadow-2xl min-w-[210px] flex flex-col gap-1.5 transition-all duration-200 origin-top-left ${
              menuOpen
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
            }`}
          >
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  setActive(item.id);
                  setMenuOpen(false);
                }}
                className={`min-h-[46px] px-4 py-2.5 rounded-xl font-bit text-lg flex items-center gap-3 whitespace-nowrap transition-colors duration-150 ${
                  active === item.id
                    ? 'bg-accent text-[#062016] font-bold'
                    : 'bg-background text-text hover:bg-hoveraccent'
                }`}
              >
                <span className="w-6 h-6 shrink-0 flex items-center justify-center">{item.icon}</span>
                <span className="leading-none">{item.label[lang]}</span>
              </a>
            ))}
          </div>
        </nav>

        {/* ----------------------------- */}
        {/* 2. VERSIÓN DESKTOP (ASIDE) */}
        {/* ----------------------------- */}
        <aside
          className="desktop-sidebar"
          aria-label={lang === 'es' ? 'Navegación lateral' : 'Side navigation'}
          onMouseEnter={() => setShowLabels(true)}
          onMouseLeave={() => setShowLabels(false)}
        >
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                setActive(item.id);
              }}
              className={`font-bit text-lg flex items-center px-3.5 py-2.5 rounded-xl transition-colors duration-200 shadow-sm ${
                active === item.id
                  ? 'bg-accent text-[#062016] font-bold'
                  : 'text-text bg-background hover:bg-hoveraccent'
              }`}
            >
              <span className="w-6 h-6 shrink-0 flex items-center justify-center">{item.icon}</span>
              <span
                className={`overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap pointer-events-none ${
                  showLabels ? 'max-w-[150px] opacity-100 ml-3' : 'max-w-0 opacity-0'
                }`}
              >
                {item.label[lang]}
              </span>
            </a>
          ))}
        </aside>
      </>
    );
  };
  
  export default Sidebar;