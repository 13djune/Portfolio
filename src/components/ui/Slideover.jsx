import React, { useState, useEffect, useCallback } from 'react';
import { Icon } from '@iconify/react';
import { renderRichText } from '../../data/projectsData';
import { useLanguage } from '../../context/LanguageContext';

const XIcon = (props) => (
  <Icon icon="pixelarticons:close" className="w-6 h-6 pointer-events-none" {...props} />
);

const ChevronLeftIcon = (props) => (
  <Icon icon="pixelarticons:chevron-left" className="w-7 h-7 pointer-events-none" {...props} />
);

const ChevronRightIcon = (props) => (
  <Icon icon="pixelarticons:chevron-right" className="w-7 h-7 pointer-events-none" {...props} />
);

const ExternalLinkIcon = (props) => (
  <Icon icon="pixelarticons:external-link" className="w-4 h-4 pointer-events-none shrink-0" {...props} />
);

const ProjectModal = ({ project, onClose }) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const projectId = project?.id;
  useEffect(() => {
    if (projectId) setCurrentMediaIndex(0);
  }, [projectId]);

  const showNextMedia = useCallback(
    (e) => {
      e?.stopPropagation();
      if (project?.media?.length > 1) {
        setCurrentMediaIndex((prev) => (prev + 1) % project.media.length);
      }
    },
    [project]
  );

  const showPreviousMedia = useCallback(
    (e) => {
      e?.stopPropagation();
      if (project?.media?.length > 1) {
        setCurrentMediaIndex((prev) => (prev - 1 + project.media.length) % project.media.length);
      }
    },
    [project]
  );

  // Bloquear scroll del body y habilitar navegación con teclado (Escape, flechas)
  useEffect(() => {
    if (!project) {
      document.body.style.overflow = 'unset';
      return;
    }
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') showNextMedia();
      else if (e.key === 'ArrowLeft') showPreviousMedia();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, showNextMedia, showPreviousMedia]);

  if (!project) return null;

  const { role, team, tools, time, learned, caseDetails, links, media, additionalText } = project;
  const paragraphs = additionalText
    ? additionalText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  const processSteps = caseDetails
    ? [
        { number: '01', title: isEn ? 'The challenge' : 'El reto', text: caseDetails.problem, highlight: false },
        { number: '02', title: isEn ? 'Options explored' : 'Alternativas evaluadas', text: caseDetails.options, highlight: false },
        { number: '03', title: isEn ? 'Key decision' : 'Decisión clave', text: caseDetails.decision, highlight: false },
        { number: '04', title: isEn ? 'Outcome' : 'Resultado', text: caseDetails.result, highlight: true },
      ].filter((step) => Boolean(step.text))
    : [];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop oscuro opaco con desenfoque */}
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* CONTENEDOR DEL POP-UP */}
      <div className="relative w-full h-full md:h-auto md:max-h-[92vh] md:w-full md:max-w-5xl bg-background text-text md:rounded-2xl shadow-2xl flex flex-col overflow-hidden border-2 border-black/15 dark:border-white/15">
        {/* 1. CABECERA FIJA CON JERARQUÍA LIMPIA */}
        <header className="flex-none px-4 py-4 sm:px-6 sm:py-5 border-b border-black/10 dark:border-white/15 bg-background z-20 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="project-modal-title"
              className="text-xl sm:text-2xl md:text-3xl font-bold text-text leading-snug text-balance"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base font-bit text-text opacity-75 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>{role}</span>
              {time && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{time}</span>
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            aria-label={isEn ? 'Close project details' : 'Cerrar detalle del proyecto'}
            className="min-w-[44px] min-h-[44px] shrink-0 flex items-center justify-center rounded-xl border border-black/15 dark:border-white/15 bg-background text-text hover:bg-accent hover:text-[#062016] hover:border-accent transition-colors"
            onClick={onClose}
          >
            <XIcon />
          </button>
        </header>

        {/* CUERPO CON SCROLL */}
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7 md:px-8 md:py-8 space-y-8 md:space-y-10">
          {/* 2. VISOR DE MEDIA + MINIATURAS */}
          {media?.length > 0 ? (
            <section
              aria-label={isEn ? 'Project gallery' : 'Galería del proyecto'}
              className="space-y-3"
            >
              <div
                className="relative w-full rounded-xl overflow-hidden bg-black/[0.04] dark:bg-white/[0.04] border border-black/10 dark:border-white/15 aspect-[16/10] md:aspect-[16/9] md:max-h-[460px] flex items-center justify-center"
                onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
                onTouchEnd={(e) => {
                  if (touchStartX === null) return;
                  const diff = e.changedTouches[0].clientX - touchStartX;
                  if (Math.abs(diff) > 40) {
                    if (diff < 0) showNextMedia();
                    else showPreviousMedia();
                  }
                  setTouchStartX(null);
                }}
              >
                {media[currentMediaIndex] &&
                  (media[currentMediaIndex].type === 'image' ? (
                    <img
                      src={media[currentMediaIndex].src}
                      alt={`${project.title} - ${isEn ? 'view' : 'vista'} ${currentMediaIndex + 1}`}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <video
                      src={media[currentMediaIndex].src}
                      controls
                      playsInline
                      className="w-full h-full object-contain"
                    />
                  ))}

                {media.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={isEn ? 'Previous view' : 'Vista anterior'}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center bg-background border-2 border-text text-text hover:bg-primary hover:text-[#062016] rounded-xl shadow-md transition-colors"
                      onClick={showPreviousMedia}
                    >
                      <ChevronLeftIcon />
                    </button>
                    <button
                      type="button"
                      aria-label={isEn ? 'Next view' : 'Vista siguiente'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center bg-background border-2 border-text text-text hover:bg-primary hover:text-[#062016] rounded-xl shadow-md transition-colors"
                      onClick={showNextMedia}
                    >
                      <ChevronRightIcon />
                    </button>
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-background border border-black/15 dark:border-white/20 font-bit text-xs sm:text-sm text-text tabular-nums shadow-sm">
                      {currentMediaIndex + 1} / {media.length}
                    </div>
                  </>
                )}
              </div>

              {/* Barra de navegación rápida entre vistas */}
              {media.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {media.map((item, idx) => {
                    const isCurrent = idx === currentMediaIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentMediaIndex(idx)}
                        aria-label={`${isEn ? 'View slide' : 'Ver vista'} ${idx + 1}`}
                        className={`relative shrink-0 w-16 h-11 sm:w-20 sm:h-12 rounded-lg overflow-hidden border-2 transition-all ${
                          isCurrent
                            ? 'border-primary ring-2 ring-primary/40 opacity-100'
                            : 'border-black/10 dark:border-white/15 opacity-60 hover:opacity-100'
                        }`}
                      >
                        {item.type === 'image' ? (
                          <img
                            src={item.src}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-black/80 text-white flex items-center justify-center font-bit text-xs">
                            ▶ Video
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          ) : (
            <section className="rounded-xl border border-black/10 dark:border-white/15 bg-gradient-to-br from-[#9e99f8]/20 via-[#3ed9a6]/10 to-[#3fe2f7]/15 p-6 sm:p-8 text-center space-y-3">
              <p className="font-daydream text-lg sm:text-xl text-primary">{project.title}</p>
              <p className="text-base sm:text-lg text-text max-w-xl mx-auto leading-relaxed">
                {renderRichText(project.description)}
              </p>
              {links?.[0] && (
                <div className="pt-1">
                  <a
                    href={links[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixelbutton text-sm sm:text-base whitespace-nowrap"
                  >
                    <span>
                      {isEn ? `Explore ${links[0].label}` : `Explorar ${links[0].label}`}
                    </span>
                    <ExternalLinkIcon />
                  </a>
                </div>
              )}
            </section>
          )}

          {/* 3. VISIÓN GENERAL + FICHA TÉCNICA (2 COLUMNAS EN DESKTOP) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Narrativa principal */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-text">
                  {isEn ? 'Project overview' : 'Resumen del proyecto'}
                </h3>
                <p className="mt-3 text-lg sm:text-xl text-text leading-relaxed">
                  {renderRichText(project.description)}
                </p>
              </div>

              {paragraphs.length > 0 && (
                <div className="space-y-3.5 pt-1 max-w-prose">
                  {paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base sm:text-lg text-text opacity-90 leading-relaxed"
                    >
                      {renderRichText(paragraph)}
                    </p>
                  ))}
                </div>
              )}

              {/* Enlaces del proyecto */}
              {links?.length > 0 && (
                <div className="pt-3 flex flex-wrap gap-2.5">
                  {links.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixelbutton !m-0 !py-2 !px-4 text-sm sm:text-base whitespace-nowrap"
                    >
                      <span>{link.label}</span>
                      <ExternalLinkIcon />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Ficha técnica estructurada */}
            <aside className="lg:col-span-5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/15 p-5 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-text pb-3 border-b border-black/10 dark:border-white/15">
                {isEn ? 'Project specs' : 'Ficha técnica'}
              </h3>

              <dl className="divide-y divide-black/10 dark:divide-white/10 font-bit">
                <div className="py-3">
                  <dt className="text-sm text-primary font-bold tracking-wide">
                    {isEn ? 'Role' : 'Rol'}
                  </dt>
                  <dd className="mt-0.5 text-base text-text leading-snug">{role}</dd>
                </div>

                <div className="py-3">
                  <dt className="text-sm text-primary font-bold tracking-wide">
                    {isEn ? 'Team' : 'Equipo'}
                  </dt>
                  <dd className="mt-0.5 text-base text-text leading-snug">{team}</dd>
                </div>

                <div className="py-3">
                  <dt className="text-sm text-primary font-bold tracking-wide">
                    {isEn ? 'Timeline' : 'Duración'}
                  </dt>
                  <dd className="mt-0.5 text-base text-text leading-snug">{time}</dd>
                </div>

                {tools?.length > 0 && (
                  <div className="pt-3">
                    <dt className="text-sm text-primary font-bold tracking-wide">
                      {isEn ? 'Tools' : 'Herramientas'}
                    </dt>
                    <dd className="mt-1 text-base text-text leading-relaxed">
                      {tools.map((tool, i) => (
                        <React.Fragment key={i}>
                          <span className="inline-block">{tool}</span>
                          {i < tools.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="mx-1.5 text-primary opacity-75"
                            >
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </section>

          {/* 4. PROCESO DE DISEÑO EN ORDEN CRONOLÓGICO (01 → 04) */}
          {processSteps.length > 0 && (
            <section className="space-y-5 pt-2 border-t border-black/10 dark:border-white/15">
              <div className="pt-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-text">
                  {isEn ? 'Process & outcome' : 'Proceso y resultado'}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-text opacity-75">
                  {isEn ? (
                    <>
                      From identifying the challenge to the <strong>final solution</strong>.
                    </>
                  ) : (
                    <>
                      De la detección del problema hasta la <strong>solución final</strong>.
                    </>
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {processSteps.map((step) => (
                  <div
                    key={step.number}
                    className={`rounded-xl p-5 flex flex-col gap-2 transition-colors ${
                      step.highlight
                        ? 'bg-black/[0.04] dark:bg-white/[0.06] border-2 border-primary'
                        : 'bg-background border border-black/15 dark:border-white/15'
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5 font-bit">
                      <span className="text-sm sm:text-base font-bold text-primary tabular-nums">
                        {step.number}.
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-text leading-tight">
                        {step.title}
                      </h4>
                    </div>
                    <p className="text-base text-text opacity-90 leading-relaxed">
                      {renderRichText(step.text)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. APRENDIZAJE CLAVE (Paleta morada de la página) */}
          {learned && (
            <section className="rounded-xl bg-[#9e99f8]/20 dark:bg-[#6e3bfc]/25 border-2 border-secondary p-5 sm:p-6">
              <h3 className="text-base sm:text-lg font-bold text-[#6e3bfc] dark:text-[#b3b1fc] font-bit tracking-wide">
                {isEn ? 'Key takeaway' : 'Aprendizaje clave'}
              </h3>
              <blockquote className="mt-2 text-base sm:text-lg text-text font-bit leading-relaxed">
                “{renderRichText(learned)}”
              </blockquote>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;