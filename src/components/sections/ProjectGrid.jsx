import React, { useState } from 'react';
import { projectsData, renderRichText, getLocalizedProject } from '../../data/projectsData';
import Slideover from '../ui/Slideover';
import FancyButton from '../FancyButton';
import { useLanguage } from '../../context/LanguageContext';
import ScrollReveal from '../ui/ScrollReveal';

const ProjectGrid = () => {
  const { lang } = useLanguage();
  const [activeProjectId, setActiveProjectId] = useState(null);

  const activeProject = activeProjectId
    ? getLocalizedProject(
        projectsData.find((p) => p.id === activeProjectId),
        lang
      )
    : null;

  const openSlideover = (project) => {
    setActiveProjectId(project.id);
  };

  const closeSlideover = () => {
    setActiveProjectId(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-4 sm:py-6 px-0 sm:px-4 lg:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projectsData.map((rawProject, index) => {
          const project = getLocalizedProject(rawProject, lang);
          return (
            <ScrollReveal key={project.id} delay={index % 3} className="h-full">
              <article
                className="h-full rounded-xl pixelbutton3 !p-0 !m-0 overflow-hidden transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
              <div>
                {project.media && project.media[0] ? (
                  <div className="w-full aspect-[16/10] overflow-hidden bg-black/[0.04] dark:bg-white/[0.04] border-b border-black/10 dark:border-white/10">
                    {project.media[0].type === 'image' ? (
                      <img
                        src={project.media[0].src}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <video
                        src={project.media[0].src}
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                ) : (
                  <div className="w-full aspect-[16/10] flex flex-col items-center justify-center bg-gradient-to-br from-[#9e99f8]/25 via-[#3ed9a6]/15 to-[#3fe2f7]/20 border-b border-black/10 dark:border-white/10 px-5 text-center">
                    <span className="font-daydream text-xl text-primary">{project.title}</span>
                    <span className="font-bit text-sm text-text opacity-80 mt-2">{project.role}</span>
                    <span className="font-bit text-xs text-text opacity-60 mt-1">{project.team}</span>
                  </div>
                )}

                <div className="p-4 sm:p-5 flex flex-col items-center text-center">
                  <h4 className="text-xl sm:text-2xl font-bit text-text font-bold">{project.title}</h4>
                  <p className="mt-2 text-base sm:text-lg text-text opacity-90 leading-snug">
                    {renderRichText(project.description)}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-5 pt-1 flex justify-center">
                <FancyButton
                  className="font-bit w-max text-text rounded-lg flex flex-row items-center justify-center"
                  onClick={() => openSlideover(rawProject)}
                  label={lang === 'en' ? 'View more' : 'Ver más'}
                />
              </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
      <Slideover project={activeProject} onClose={closeSlideover} />
    </div>
  );
};

export default ProjectGrid;