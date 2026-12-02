import React from 'react';
import SkillCircle from '../ui/SkillCircle';
import Avatar from '../../assets/img/avatar.png';
import VS from '../../assets/img/Visual-Studio-Code.png';
import Adobe from '../../assets/img/Adobe.png';
import Git from '../../assets/img/github.png';
import Figma from '../../assets/img/Figma.png';
import Microsoft from '../../assets/img/Microsoft.png';
import Blender from '../../assets/img/Blender.png';
import DownloadButtons from '../ui/DownloadButtons';
import { useLanguage } from '../../context/LanguageContext';
import ScrollReveal from '../ui/ScrollReveal';

const About = () => {
    const { lang } = useLanguage();
    const isEn = lang === 'en';

    const skills = [
        { icon: Adobe, percent: 75, color: '#ff6b6b', label: 'Adobe Suite' },
        { icon: VS, percent: 87, color: '#08aabf', label: 'Visual Studio Code' },
        { icon: Git, percent: 83, color: '#9e99f8', label: 'GitHub' },
        { icon: Figma, percent: 80, color: '#32cd32', label: 'Figma' },
        { icon: Microsoft, percent: 70, color: '#e36b2c', label: 'Microsoft Office' },
        { icon: Blender, percent: 60, color: '#ffa200', label: 'Blender' },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-full h-full fill-current" aria-hidden="true">
                    <path fill="currentColor" d="M30.47 18.28V7.62h-1.52v9.14h-1.52v-1.52H25.9v12.19h1.53V25.9h3.04v-1.52H32v-6.1zm-6.09-6.09h1.52v3.05h-1.52ZM6.09 27.43v1.52h1.53v1.53h1.52v-1.53h13.71v1.53h1.53v-1.53h1.52v-1.52zm16.76-9.15h1.53v3.05h-1.53Zm0-7.61h1.53v1.52h-1.53Zm-3.04 6.09h3.04v1.52h-3.04ZM9.14 30.48h13.71V32H9.14Zm10.67-9.15h3.04v1.53h-3.04Zm-1.53-3.05h1.53v3.05h-1.53Zm0-16.76h1.53v1.53h-1.53Zm-4.57 22.86h4.57v1.52h-4.57Zm0-24.38h4.57v1.52h-4.57Zm-1.52 18.28h1.52v3.05h-1.52Zm0-16.76h1.52v1.53h-1.52ZM9.14 16.76h3.05v1.52H9.14Zm13.71-6.09V9.14h-6.09V4.57h1.52V3.05h-4.57v1.52h1.52v4.57H9.14v1.53z" />
                    <path fill="currentColor" d="M9.14 21.33h3.05v1.53H9.14Zm-1.52-3.05h1.52v3.05H7.62Zm0-7.61h1.52v1.52H7.62Zm-1.53 1.52h1.53v3.05H6.09Zm0 3.05H4.57v1.52H3.04V7.62H1.52v10.66H0v6.1h1.52v1.52h3.05v1.53h1.52z" />
                </svg>
            ),
            percent: 85,
            color: '#3ed9a6',
            label: isEn ? 'AI Tools' : 'Uso de IAs',
            sublabel: isEn ? 'Claude, Gemini, AI Studio & Figma Weave' : 'Claude, Gemini, AI Studio y Weave de Figma',
        },
    ];

    return (
        <section id="about" className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-12 my-6 md:my-12">
            <div className="max-w-6xl w-full mx-auto text-center">
                <ScrollReveal>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10">
                        {isEn ? 'About Me' : 'Sobre Mi'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-14 md:mb-16">
                    <div className="flex justify-center">
                        <img
                            src={Avatar}
                            alt="Belén Castillo"
                            className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 object-cover"
                        />
                    </div>
                    <div className="text-center md:text-left max-w-prose mx-auto md:mx-0">
                        {isEn ? (
                            <>
                                <p className="text-base sm:text-lg text-text leading-relaxed mb-4 sm:mb-5">
                                    I am a <strong>Front-End Developer</strong> and <strong>UX/UI Designer</strong> passionate about crafting{' '}
                                    <strong>memorable digital experiences</strong>. With a background in design and web development, I blend{' '}
                                    <strong>technical skills</strong> with <strong>artistic sensitivity</strong> to build thoughtful projects.
                                </p>
                                <p className="text-base sm:text-lg text-text leading-relaxed mb-4 sm:mb-5">
                                    My focus is on building <strong>intuitive interfaces</strong>,{' '}
                                    <strong>responsive design</strong>, and <strong>smooth user experiences</strong>. I love exploring{' '}
                                    <strong>new technologies</strong> and taking on creative challenges.
                                </p>
                                <p className="text-base sm:text-lg text-text leading-relaxed mb-4 sm:mb-5">
                                    When I&apos;m not coding, I enjoy <strong>digital art</strong>, <strong>illustration</strong>, and
                                    exploring trends in <strong>interactive design</strong>.
                                </p>
                                <p className="text-base sm:text-lg text-text">
                                    If you&apos;d like to <strong>download my CV</strong>, you can get it here:
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="text-base sm:text-lg text-text leading-relaxed mb-4 sm:mb-5">
                                    Soy una <strong>desarrolladora Front-End</strong> y <strong>diseñadora UX/UI</strong> apasionada por crear{' '}
                                    <strong>experiencias digitales memorables</strong>. Con formación en diseño y desarrollo web, combino{' '}
                                    <strong>habilidades técnicas</strong> con <strong>sensibilidad artística</strong> para construir proyectos innovadores.
                                </p>
                                <p className="text-base sm:text-lg text-text leading-relaxed mb-4 sm:mb-5">
                                    Mi enfoque se centra en la creación de <strong>interfaces intuitivas</strong>,{' '}
                                    <strong>responsive design</strong> y <strong>experiencias de usuario excepcionales</strong>. Me encanta explorar{' '}
                                    <strong>nuevas tecnologías</strong> y enfrentar desafíos creativos.
                                </p>
                                <p className="text-base sm:text-lg text-text leading-relaxed mb-4 sm:mb-5">
                                    Cuando no estoy programando, disfruto del <strong>arte digital</strong>, la <strong>ilustración</strong> y
                                    explorar tendencias en <strong>diseño interactivo</strong>.
                                </p>
                                <p className="text-base sm:text-lg text-text">
                                    Si quieres <strong>descargar mi CV</strong>, puedes hacerlo aquí:
                                </p>
                            </>
                        )}
                        <DownloadButtons />
                    </div>
                </div>
                </ScrollReveal>

                {/* Sección de habilidades */}
                <ScrollReveal className="mb-14 md:mb-16">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-text mb-8">
                        {isEn ? 'My Skills' : 'Mis Habilidades'}
                    </h3>
                    <div className="flex flex-wrap justify-center gap-y-7 gap-x-4 sm:gap-x-6">
                        {skills.map((skill, index) => (
                            <SkillCircle
                                key={index}
                                icon={skill.icon}
                                percent={skill.percent}
                                color={skill.color}
                                label={skill.label}
                                sublabel={skill.sublabel}
                                size={92}
                            />
                        ))}
                    </div>
                </ScrollReveal>

                {/* Experiencia y educación (por encima de Soft Skills) */}
                <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-14 md:mb-16">
                    {/* EXPERIENCIA */}
                    <div>
                        <h4 className="text-xl sm:text-2xl font-bold font-daydream text-text mb-4 text-center md:text-left">
                            {isEn ? 'Experience' : 'Experiencia'}
                        </h4>
                        <div className="space-y-4">
                            {/* Card FNAC España (Actual) */}
                            <a href="https://www.fnac.es/" target="_blank" rel="noopener noreferrer" className="w-full p-4 flex flex-col sm:flex-row pixelbutton2 items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" className='w-12 sm:w-14 text-text fill-current pointer-events-none shrink-0'>
                                    <path fill="currentColor" d="M29.71 1.53h1.53v18.28h-1.53ZM2.28 30.48v-1.52H.76V32h30.48v-3.04h-1.53v1.52zm25.91-3.05h1.52v1.53h-1.52Zm-1.52-1.52h1.52v1.52h-1.52ZM6.86 22.86v1.52h18.28v-1.52h-4.57v-1.52h9.14v-1.53H2.28v1.53h9.15v1.52Zm6.09-1.52h6.1v1.52h-6.1Zm12.19 3.04h1.53v1.53h-1.53Zm3.05-21.33H3.81v15.24h24.38Zm-1.52 13.71H5.33V4.57h21.34Zm-3.05 10.67h1.52v1.53h-1.52Zm-1.53-1.52h1.53v1.52h-1.53Z"/>
                                    <path fill="currentColor" d="M19.05 10.67h1.52v1.52h1.52v-1.52h1.53V9.15h1.52V7.62h-1.52V6.1h-1.53v1.52h-1.52V6.1h-1.52v1.52h-1.53v1.53h1.53zm0 16.76h1.52v1.53h-1.52Zm-1.53-1.52h1.53v1.52h-1.53Zm-3.05 1.52H16v1.53h-1.53Zm-1.52-1.52h1.52v1.52h-1.52Zm-1.52 1.52h1.52v1.53h-1.52Zm-3.05-1.52H9.9v1.52H8.38Zm-1.52 1.52h1.52v1.53H6.86Zm-1.53-3.05h1.53v1.53H5.33Zm-1.52 1.53h1.52v1.52H3.81ZM2.28 0h27.43v1.53H2.28Zm0 27.43h1.53v1.53H2.28ZM.76 1.53h1.52v18.28H.76Z"/>
                                </svg>
                                <div className='pointer-events-none'>
                                    <h5 className="font-semibold text-primary font-bit text-xl sm:text-2xl leading-tight">
                                        {isEn ? 'Junior Web Technician' : 'Técnico Jr. de Web'}
                                    </h5>
                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 mt-1.5">
                                        <span className="place-highlight font-bit text-sm sm:text-base">
                                            <strong>FNAC España</strong>
                                        </span>
                                        <span className="font-bit text-text opacity-80 text-sm sm:text-base">
                                            {isEn ? 'February 2026 - Present' : 'Febrero 2026 - Presente'}
                                        </span>
                                    </div>
                                    <p className="text-base sm:text-lg text-text mt-2 leading-snug">
                                        {isEn ? (
                                            <>Design of <strong>web visual assets</strong> and development of <strong>campaign landing pages</strong> alongside <strong>SEO and UX</strong> teams using the company&apos;s <strong>in-house CMS</strong>.</>
                                        ) : (
                                            <>Diseño de <strong>creatividades para la web</strong> y desarrollo de <strong>landings para campañas</strong> de la mano de equipos de <strong>SEO y UX</strong> en un <strong>CMS propio</strong> de la empresa.</>
                                        )}
                                    </p>
                                </div>
                            </a>

                            {/* Card 1 */}
                            <a href="#projects" rel="noopener noreferrer" className="w-full p-4 flex flex-col sm:flex-row pixelbutton2 items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Coding-Apps-Websites-Dinosaur-Error--Streamline-Pixel" className='w-12 sm:w-14 fill-text pointer-events-none shrink-0'>
                                    <desc>Coding Apps Websites Dinosaur Error Streamline Icon: https://streamlinehq.com</desc>
                                    <g><path d="M22.86 18.85875H24v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="m24 10.85625 0 -2.2874999999999996 -1.1400000000000001 0 0 1.1475 -1.1475 0 0 -2.2874999999999996 -1.1400000000000001 0 0 4.574999999999999 -1.1475 0 0 -1.1475 -1.1400000000000001 0 0 2.2874999999999996 2.2874999999999996 0 0 3.4275 -5.715 0 0 1.1475 9.1425 0 0 -1.1475 -2.2874999999999996 0 0 -5.715 2.2874999999999996 0z" strokeWidth="0.75"></path><path d="M21.7125 0.57375H24v1.1400000000000001h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M19.424999999999997 18.85875h1.1475v1.1400000000000001H19.424999999999997Z" strokeWidth="0.75"></path><path d="M18.285 2.86125h2.2874999999999996v1.1400000000000001h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M14.857499999999998 18.85875h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="m14.857499999999998 7.428749999999999 -3.4275 0 0 1.1400000000000001 3.4275 0 0 1.1475 1.1400000000000001 0 0 -5.715 -1.1400000000000001 0 0 3.4275z" strokeWidth="0.75"></path><path d="M10.2825 12.00375h-2.2800000000000002v1.1400000000000001h2.2800000000000002v1.1400000000000001h-2.2800000000000002v-1.1400000000000001H6.855v4.574999999999999h3.4275v1.1400000000000001H6.855v1.1400000000000001H3.4275V21.15H4.574999999999999v2.2800000000000002h2.2800000000000002v-1.1400000000000001H5.715V21.15h3.4275v-1.1475h1.1400000000000001v1.1475h2.2874999999999996v-1.1475h-1.1400000000000001v-4.5675h1.1400000000000001v1.1400000000000001h1.1475v-2.2874999999999996h-2.2874999999999996v-3.4275h3.4275v-1.1400000000000001h-4.574999999999999Zm0 4.5675h-2.2800000000000002v-1.1400000000000001h2.2800000000000002Z" strokeWidth="0.75"></path><path d="M8.0025 0.57375h2.2800000000000002v1.1400000000000001h-2.2800000000000002Z" strokeWidth="0.75"></path><path d="M6.855 5.14125h1.1475v2.2874999999999996H6.855Z" strokeWidth="0.75"></path><path d="M5.715 2.86125h9.1425v1.1400000000000001H5.715Z" strokeWidth="0.75"></path><path d="M5.715 17.71875h1.1400000000000001v1.1400000000000001H5.715Z" strokeWidth="0.75"></path><path d="M4.574999999999999 4.00125h1.1400000000000001v8.0025H4.574999999999999Z" strokeWidth="0.75"></path><path d="M3.4275 12.00375H4.574999999999999v3.4275H3.4275Z" strokeWidth="0.75"></path><path d="M2.2874999999999996 18.85875h1.1400000000000001v1.1400000000000001H2.2874999999999996Z" strokeWidth="0.75"></path><path d="M2.2874999999999996 15.431249999999999h1.1400000000000001v1.1400000000000001H2.2874999999999996Z" strokeWidth="0.75"></path><path d="M1.1400000000000001 17.71875h1.1475v1.1400000000000001H1.1400000000000001Z" strokeWidth="0.75"></path><path d="M0 4.00125h2.2874999999999996v1.1400000000000001H0Z" strokeWidth="0.75"></path><path d="m1.1400000000000001 15.431249999999999 1.1475 0 0 -1.1475 -1.1475 0 0 -1.1400000000000001 -1.1400000000000001 0 0 4.574999999999999 1.1400000000000001 0 0 -2.2874999999999996z" strokeWidth="0.75"></path></g>
                                </svg>
                                <div className='pointer-events-none'>
                                    <h5 className="font-semibold text-primary font-bit text-xl sm:text-2xl leading-tight">
                                        {isEn ? 'Front-End Developer' : 'Desarrolladora front-end'}
                                    </h5>
                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 mt-1.5">
                                        <span className="place-highlight font-bit text-sm sm:text-base">
                                            <strong>Freelance</strong>
                                        </span>
                                        <span className="font-bit text-text opacity-80 text-sm sm:text-base">
                                            {isEn ? '2023 - Present' : '2023 - Presente'}
                                        </span>
                                    </div>
                                    <p className="text-base sm:text-lg text-text mt-2 leading-snug">
                                        {isEn ? (
                                            <>Development of <strong>web applications</strong> and <strong>custom portfolios</strong>.</>
                                        ) : (
                                            <>Desarrollo de <strong>aplicaciones web</strong> y <strong>portfolios personalizados</strong>.</>
                                        )}
                                    </p>
                                </div>
                            </a>

                            {/* Card 2 */}
                            <a href="https://ging.github.io/" target="_blank" rel="noopener noreferrer" className="w-full p-4 flex flex-col sm:flex-row pixelbutton2 items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Coding-Apps-Websites-Programming-Browser--Streamline-Pixel" className='w-12 sm:w-14 fill-text pointer-events-none shrink-0'>
                                    <desc>Coding Apps Websites Programming Browser Streamline Icon: https://streamlinehq.com</desc>
                                    <g><path d="m1.1400000000000001 6.855 21.72 0 0 14.857499999999998 1.1400000000000001 0 0 -19.424999999999997 -1.1400000000000001 0 0 3.4275 -21.72 0 0 -3.4275 -1.1400000000000001 0 0 19.424999999999997 1.1400000000000001 0 0 -14.857499999999998z" strokeWidth="0.75"></path><path d="M1.1400000000000001 21.7125h21.72v1.1475H1.1400000000000001Z" strokeWidth="0.75"></path><path d="M3.4275 9.1425v10.290000000000001h17.145V9.1425Zm6.855 5.715h-1.1400000000000001v1.1400000000000001h-1.1400000000000001v1.1475H6.855v-1.1475h1.1475v-1.1400000000000001h1.1400000000000001v-1.1400000000000001h-1.1400000000000001v-1.1475H6.855v-1.1400000000000001h1.1475v1.1400000000000001h1.1400000000000001v1.1475h1.1400000000000001Zm6.862500000000001 0h-4.574999999999999v-1.1400000000000001h4.574999999999999Z" strokeWidth="0.75"></path><path d="M6.855 3.4275h1.1475V4.574999999999999H6.855Z" strokeWidth="0.75"></path><path d="M4.574999999999999 3.4275h1.1400000000000001V4.574999999999999H4.574999999999999Z" strokeWidth="0.75"></path><path d="M2.2874999999999996 3.4275h1.1400000000000001V4.574999999999999H2.2874999999999996Z" strokeWidth="0.75"></path><path d="M1.1400000000000001 1.1400000000000001h21.72v1.1475H1.1400000000000001Z" strokeWidth="0.75"></path></g>
                                </svg>
                                <div className='pointer-events-none'>
                                    <h5 className="font-semibold text-primary font-bit text-xl sm:text-2xl leading-tight">
                                        {isEn ? 'Front-End & UI/UX Designer' : 'Diseñadora front-end & UI/UX'}
                                    </h5>
                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 mt-1.5">
                                        <span className="place-highlight font-bit text-sm sm:text-base">
                                            <strong>
                                                {isEn
                                                    ? 'UPM-GING (Next Generation Research Group)'
                                                    : 'UPM-GING (Grupo de Investigación Next Generation)'}
                                            </strong>
                                        </span>
                                        <span className="font-bit text-text opacity-80 text-sm sm:text-base">
                                            {isEn ? 'Internship · April - June 2025' : 'Prácticas · Abril - Junio 2025'}
                                        </span>
                                    </div>
                                    <p className="text-base sm:text-lg text-text mt-2 leading-snug">
                                        {isEn ? (
                                            <>Building <strong>user interfaces</strong> and designing <strong>user experiences</strong>, where I learned <strong>MongoDB</strong> and <strong>React</strong>.</>
                                        ) : (
                                            <>Programación de <strong>interfaces</strong> y diseño de <strong>experiencias de usuario</strong>, donde aprendí <strong>MongoDB</strong> y <strong>React</strong>.</>
                                        )}
                                    </p>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* EDUCACION */}
                    <div>
                        <h4 className="text-xl sm:text-2xl font-bold text-text font-daydream mb-4 text-center md:text-left">
                            {isEn ? 'Education' : 'Educacion'}
                        </h4>
                        <div className="space-y-4">
                            {/* Card 1 */}
                            <a href="https://www.udit.es/grado-en-diseno-multimedia-y-grafico/" target="_blank" rel="noopener noreferrer" className="w-full p-4 flex flex-col sm:flex-row pixelbutton2 items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Design-Drawing-Board--Streamline-Pixel" className='w-12 sm:w-14 fill-text pointer-events-none shrink-0'>
                                    <desc>Design Drawing Board Streamline Icon: https://streamlinehq.com</desc>
                                    <g><path d="m22.856250000000003 19.424999999999997 -1.1400000000000001 0 0 3.4275 -1.1400000000000001 0 0 -2.2800000000000002 -1.1475 0 0 3.4275 3.4275 0 0 -4.574999999999999z" strokeWidth="0.75"></path><path d="M20.576249999999998 14.857499999999998h1.1400000000000001v4.5675h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M18.28875 17.137500000000003h1.1400000000000001v3.435h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M18.28875 12.57h1.1400000000000001v2.2874999999999996h1.1475v-3.4275h-1.1475V5.715h1.1475v-4.574999999999999h-8.0025V0h-1.1400000000000001v1.1400000000000001H3.4312500000000004v4.574999999999999H4.574999999999999V2.2874999999999996h12.5775v3.4275h-1.1475v5.715h-1.1400000000000001v4.5675H2.2912500000000002v-4.5675h-1.1475v5.7075000000000005h2.2874999999999996v3.435H4.574999999999999v-3.435h1.1475v3.435H4.574999999999999v2.2800000000000002H3.4312500000000004v-2.2800000000000002h-1.1400000000000001V24h3.4275v-2.2874999999999996h6.855V24h3.4275v-3.4275h-1.1400000000000001v2.2800000000000002h-1.1475v-2.2800000000000002h-6.855V19.424999999999997h6.855v1.1475h1.1475v-3.435h1.1400000000000001v3.435h1.1475v-3.435h1.1400000000000001Zm-4.574999999999999 5.715h-6.855v-1.1475h6.855Z" strokeWidth="0.75"></path><path d="M13.713750000000001 7.995h1.1475v2.2874999999999996h-1.1475Z" strokeWidth="0.75"></path><path d="M12.57375 10.2825h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M12.57375 6.855h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M12.57375 3.4275h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M6.85875 12.57h5.715v1.1400000000000001h-5.715Z" strokeWidth="0.75"></path><path d="M10.286249999999999 7.995h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M9.14625 10.2825h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M6.85875 7.995h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="m12.57375 6.855 0 -2.2874999999999996 -1.1400000000000001 0 0 1.1475 -1.1475 0 0 -2.2874999999999996 -1.1400000000000001 0 0 2.2874999999999996 -1.1400000000000001 0 0 -1.1475 -1.1475 0 0 1.1475 -1.1400000000000001 0 0 1.1400000000000001 6.855 0z" strokeWidth="0.75"></path><path d="M5.71875 10.2825h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M5.71875 3.4275h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M4.57125 6.855h1.1475v3.4275h-1.1475Z" strokeWidth="0.75"></path><path d="M2.2912500000000002 5.715h1.1400000000000001v5.715h-1.1400000000000001Z" strokeWidth="0.75"></path></g>
                                </svg>
                                <div className='pointer-events-none'>
                                    <h5 className="font-semibold text-primary font-bit text-xl sm:text-2xl leading-tight">
                                        {isEn ? 'B.A. in Graphic & Multimedia Design' : 'Grado en Diseño Gráfico y Multimedia'}
                                    </h5>
                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 mt-1.5">
                                        <span className="place-highlight font-bit text-sm sm:text-base">
                                            <strong>UDIT</strong>
                                        </span>
                                        <span className="font-bit text-text opacity-80 text-sm sm:text-base">
                                            2019 - 2024
                                        </span>
                                    </div>
                                    <p className="text-base sm:text-lg text-text mt-2 leading-snug">
                                        {isEn ? (
                                            <>Comprehensive training in <strong>graphic design</strong>, <strong>visual identity</strong>, editorial, animation, and <strong>multimedia design</strong>, combining visual storytelling with <strong>web development</strong> fundamentals.</>
                                        ) : (
                                            <>Formación integral en <strong>diseño gráfico</strong>, <strong>identidad visual</strong>, editorial, animación y <strong>diseño multimedia</strong>, combinando narrativa visual con bases de <strong>desarrollo web</strong>.</>
                                        )}
                                    </p>
                                </div>
                            </a>

                            {/* Card 2 */}
                            <a href="https://mdi.esdmadrid.es/" target="_blank" rel="noopener noreferrer" className="w-full p-4 flex flex-col sm:flex-row pixelbutton2 items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Coding-Apps-Websites-Mobile--Streamline-Pixel" className='w-12 sm:w-14 fill-text pointer-events-none shrink-0'>
                                    <desc>Coding Apps Websites Mobile Streamline Icon: https://streamlinehq.com</desc>
                                    <g><path d="M22.86 0h-6.862500000000001v1.1475h-1.1400000000000001v6.855H1.1400000000000001v1.1400000000000001h13.7175v3.435h1.1400000000000001v4.5675H1.1400000000000001V9.1425H0v10.290000000000001h1.1400000000000001v-1.1400000000000001h14.857499999999998v1.1400000000000001h1.1475v-5.715h5.715v-1.1400000000000001H24V1.1475h-1.1400000000000001Zm-4.574999999999999 1.1475h2.2874999999999996v1.1400000000000001h-2.2874999999999996Zm4.574999999999999 10.2825h-6.862500000000001V2.2874999999999996h1.1475v1.1475h4.5675V2.2874999999999996h1.1475Z" strokeWidth="0.75"></path><path d="M20.572499999999998 6.862500000000001h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M20.572499999999998 4.574999999999999h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M18.285 8.0025h2.2874999999999996v1.1400000000000001h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M17.145 6.862500000000001h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M17.145 4.574999999999999h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="m1.1400000000000001 19.4325 0 1.1400000000000001 4.574999999999999 0 0 1.1475 1.1400000000000001 0 0 -1.1475 3.4275 0 0 1.1475 1.1475 0 0 -1.1475 4.5675 0 0 -1.1400000000000001 -14.857499999999998 0z" strokeWidth="0.75"></path><path d="M13.7175 12.5775h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M12.57 13.7175h1.1475v1.1400000000000001h-1.1475Z" strokeWidth="0.75"></path><path d="M12.57 11.43h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M11.43 14.857499999999998h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M11.43 10.290000000000001h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="m5.715 22.86 0 -1.1400000000000001 -1.1400000000000001 0 0 2.2800000000000002 7.995 0 0 -2.2800000000000002 -1.1400000000000001 0 0 1.1400000000000001 -5.715 0z" strokeWidth="0.75"></path><path d="M9.1425 10.290000000000001h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M8.0025 12.5775h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M6.855 13.7175h1.1475v2.2874999999999996H6.855Z" strokeWidth="0.75"></path><path d="M4.574999999999999 14.857499999999998h1.1400000000000001v1.1475H4.574999999999999Z" strokeWidth="0.75"></path><path d="M4.574999999999999 10.290000000000001h1.1400000000000001v1.1400000000000001H4.574999999999999Z" strokeWidth="0.75"></path><path d="M3.4275 13.7175H4.574999999999999v1.1400000000000001H3.4275Z" strokeWidth="0.75"></path><path d="M3.4275 11.43H4.574999999999999v1.1475H3.4275Z" strokeWidth="0.75"></path><path d="M2.2874999999999996 12.5775h1.1400000000000001v1.1400000000000001H2.2874999999999996Z" strokeWidth="0.75"></path></g>
                                </svg>
                                <div className='pointer-events-none'>
                                    <h5 className="font-semibold text-primary font-bit text-xl sm:text-2xl leading-tight">
                                        {isEn ? "Master's in Interactive Design" : 'Máster en Diseño Interactivo'}
                                    </h5>
                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 mt-1.5">
                                        <span className="place-highlight font-bit text-sm sm:text-base">
                                            <strong>ESD Madrid</strong>
                                        </span>
                                        <span className="font-bit text-text opacity-80 text-sm sm:text-base">
                                            2024 - 2025
                                        </span>
                                    </div>
                                    <p className="text-base sm:text-lg text-text mt-2 leading-snug">
                                        {isEn ? (
                                            <>Specialization in <strong>UX/UI design</strong>, <strong>user research</strong>, information architecture, and <strong>interactive prototyping</strong> focused on real-world digital products.</>
                                        ) : (
                                            <>Especialización en <strong>diseño UX/UI</strong>, <strong>investigación con usuarios</strong>, arquitectura de la información y <strong>prototipado interactivo</strong> orientado a productos digitales reales.</>
                                        )}
                                    </p>
                                </div>
                            </a>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Soft Skills */}
                <ScrollReveal>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-text my-8">
                        Soft Skills
                    </h3>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 text-left'>
                        {/* Comunicación */}
                        <div className="w-full p-4 pixelbutton3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Email-Mail-Chat--Streamline-Pixel" className='w-12 sm:w-14 fill-text shrink-0'>
                                <desc>Email Mail Chat Streamline Icon: https://streamlinehq.com</desc>
                                <g><path d="m16.575000000000003 11.43 0 1.1400000000000001 -2.2874999999999996 0 0 1.1475 -6.855 0 0 1.1400000000000001 3.4275 0 0 1.1400000000000001 1.1400000000000001 0 0 1.1475 1.1475 0 0 1.1400000000000001 4.5675 0 0 1.1400000000000001 1.1475 0 0 1.1475 1.1400000000000001 0 0 1.1400000000000001 1.1400000000000001 0 0 -4.5675 1.1475 0 0 -1.1475 1.1400000000000001 0 0 -4.5675 -1.1400000000000001 0 0 -1.1475 -1.1475 0 0 -1.1400000000000001 -2.2800000000000002 0 0 -3.4275 -1.1475 0 0 5.715 -1.1400000000000001 0z" strokeWidth="0.75"></path><path d="M16.575000000000003 4.5675h1.1400000000000001v1.1475H16.575000000000003Z" strokeWidth="0.75"></path><path d="M13.1475 8.0025h2.2800000000000002v2.2800000000000002h-2.2800000000000002Z" strokeWidth="0.75"></path><path d="M14.287500000000001 3.4275h2.2874999999999996v1.1400000000000001h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M8.5725 8.0025h2.2874999999999996v2.2800000000000002h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M6.285 14.857499999999998h1.1475v1.1400000000000001H6.285Z" strokeWidth="0.75"></path><path d="M5.1450000000000005 2.2874999999999996h9.1425v1.1400000000000001H5.1450000000000005Z" strokeWidth="0.75"></path><path d="m5.1450000000000005 13.7175 -1.1400000000000001 0 0 4.5675 1.1400000000000001 0 0 -1.1400000000000001 1.1400000000000001 0 0 -1.1475 -1.1400000000000001 0 0 -2.2800000000000002z" strokeWidth="0.75"></path><path d="M4.005 8.0025h2.2800000000000002v2.2800000000000002H4.005Z" strokeWidth="0.75"></path><path d="M2.8575 3.4275h2.2874999999999996v1.1400000000000001H2.8575Z" strokeWidth="0.75"></path><path d="M2.8575 12.57h1.1475v1.1475H2.8575Z" strokeWidth="0.75"></path><path d="M1.7175 11.43h1.1400000000000001v1.1400000000000001H1.7175Z" strokeWidth="0.75"></path><path d="M1.7175 4.5675h1.1400000000000001v1.1475H1.7175Z" strokeWidth="0.75"></path><path d="M0.5700000000000001 5.715h1.1475v5.715H0.5700000000000001Z" strokeWidth="0.75"></path></g>
                            </svg>
                            <div>
                                <h5 className="font-semibold text-text font-bit text-xl sm:text-2xl leading-tight">
                                    {isEn ? 'Communication' : 'Comunicación'}
                                </h5>
                                <p className="text-text text-base sm:text-lg mt-1 leading-snug">
                                    {isEn ? (
                                        <>I translate <strong>complex ideas and technical concepts</strong> into clear, approachable language, keeping both <strong>clients</strong> and <strong>cross-functional teams</strong> aligned.</>
                                    ) : (
                                        <>Sé traducir <strong>ideas complejas y conceptos técnicos</strong> a un lenguaje claro y cercano, facilitando el entendimiento tanto con <strong>clientes</strong> como con <strong>equipos multidisciplinares</strong>.</>
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* Trabajo en equipo */}
                        <div className="w-full p-4 pixelbutton3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Multiple-User--Streamline-Pixel" className='w-12 sm:w-14 fill-text shrink-0'>
                                <desc>Multiple User Streamline Icon: https://streamlinehq.com</desc>
                                <g><path d="M22.86 13.713750000000001H24v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M20.572499999999998 12.57375h2.2874999999999996v1.1400000000000001h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M20.572499999999998 10.286249999999999h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="m17.145 11.43375 0 -2.2874999999999996 -1.1400000000000001 0 0 -1.1475 -1.1475 0 0 -2.2800000000000002 1.1475 0 0 -1.1475 4.5675 0 0 1.1475 1.1400000000000001 0 0 4.5675 1.1475 0 0 -6.855 -1.1475 0 0 -1.1475 -1.1400000000000001 0 0 -1.1400000000000001 -4.5675 0 0 1.1400000000000001 -1.1475 0 0 1.1475 -1.1400000000000001 0 0 3.4275 -3.4275 0 0 -3.4275 -1.1475 0 0 -1.1475 -1.1400000000000001 0 0 -1.1400000000000001 -4.574999999999999 0 0 1.1400000000000001 -1.1400000000000001 0 0 1.1475 -1.1400000000000001 0 0 6.855 1.1400000000000001 0 0 -4.5675 1.1400000000000001 0 0 -1.1475 4.574999999999999 0 0 1.1475 1.1400000000000001 0 0 2.2800000000000002 -1.1400000000000001 0 0 1.1475 -1.1400000000000001 0 0 2.2874999999999996 -3.435 0 0 1.1400000000000001 3.435 0 0 4.5675 1.1400000000000001 0 0 -5.7075000000000005 1.1400000000000001 0 0 -1.1475 5.715 0 0 1.1475 1.1475 0 0 5.7075000000000005 1.1400000000000001 0 0 -4.5675 3.4275 0 0 -1.1400000000000001 -3.4275 0z" strokeWidth="0.75"></path><path d="M18.285 21.71625h1.1475v1.1400000000000001h-1.1475Z" strokeWidth="0.75"></path><path d="M17.145 20.576249999999998h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M14.857499999999998 19.42875h2.2874999999999996v1.1475h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M14.857499999999998 17.14125h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M13.7175 12.57375h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M9.1425 18.28875h5.715v1.1400000000000001h-5.715Z" strokeWidth="0.75"></path><path d="M10.290000000000001 16.00125h3.4275v1.1400000000000001h-3.4275Z" strokeWidth="0.75"></path><path d="M9.1425 12.57375h1.1475v2.2874999999999996h-1.1475Z" strokeWidth="0.75"></path><path d="M8.0025 17.14125h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M6.862500000000001 19.42875h2.2800000000000002v1.1475H6.862500000000001Z" strokeWidth="0.75"></path><path d="M5.715 20.576249999999998h1.1475v1.1400000000000001H5.715Z" strokeWidth="0.75"></path><path d="M4.574999999999999 21.71625h1.1400000000000001v1.1400000000000001H4.574999999999999Z" strokeWidth="0.75"></path><path d="M2.2874999999999996 10.286249999999999h1.1400000000000001v1.1475H2.2874999999999996Z" strokeWidth="0.75"></path><path d="M1.1475 12.57375h2.2800000000000002v1.1400000000000001H1.1475Z" strokeWidth="0.75"></path><path d="M0 13.713750000000001h1.1475v1.1475H0Z" strokeWidth="0.75"></path></g>
                            </svg>
                            <div>
                                <h5 className="font-semibold text-text font-bit text-xl sm:text-2xl leading-tight">
                                    {isEn ? 'Teamwork' : 'Trabajo en equipo'}
                                </h5>
                                <p className="text-text text-base sm:text-lg mt-1 leading-snug">
                                    {isEn ? (
                                        <>I enjoy collaborating with others, hearing <strong>different perspectives</strong>, and working toward a <strong>shared goal</strong>.</>
                                    ) : (
                                        <>Disfruto trabajar con otras personas, ver <strong>distintas perspectivas</strong> y llegar a un <strong>objetivo en común</strong>.</>
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* Adaptabilidad */}
                        <div className="w-full p-4 pixelbutton3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Ecology-Wood-Plant-Grow--Streamline-Pixel" className='w-12 sm:w-14 fill-text shrink-0'>
                                <desc>Ecology Wood Plant Grow Streamline Icon: https://streamlinehq.com</desc>
                                <g><path d="M21.7125 22.2825H24v1.1475h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M21.7125 18.855h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M20.572499999999998 21.142500000000002h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="m21.7125 18.855 0 -1.1400000000000001 -1.1400000000000001 0 0 -8.0025 -1.1475 0 0 4.574999999999999 -1.1400000000000001 0 0 1.1400000000000001 1.1400000000000001 0 0 5.715 1.1475 0 0 -2.2874999999999996 1.1400000000000001 0z" strokeWidth="0.75"></path><path d="M18.285 8.5725h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M17.145 10.86h1.1400000000000001v2.2800000000000002h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M15.997499999999999 7.425000000000001h2.2874999999999996v1.1475h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M5.715 15.4275h12.57v1.1400000000000001H5.715Z" strokeWidth="0.75"></path><path d="M15.997499999999999 9.712499999999999h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M6.855 13.14h10.290000000000001v1.1475H6.855Z" strokeWidth="0.75"></path><path d="M13.71 22.2825h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M13.71 18.855h1.1475v2.2874999999999996h-1.1475Z" strokeWidth="0.75"></path><path d="M12.57 10.86h2.2874999999999996V12h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M10.2825 17.715h1.1475v4.5675h-1.1475Z" strokeWidth="0.75"></path><path d="M9.1425 22.2825h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M10.2825 7.425000000000001V12h1.1475V7.425000000000001h3.4275V6.285h1.1400000000000001V5.1450000000000005h1.1475V3.9975h1.1400000000000001V0.5700000000000001h-4.574999999999999v1.1475h-1.1400000000000001v1.1400000000000001h-1.1400000000000001v1.1400000000000001h-1.1475v2.2874999999999996h-1.1400000000000001V7.425000000000001Zm2.2874999999999996 -3.4275h1.1400000000000001V2.8575h1.1475V1.7175h1.1400000000000001v1.1400000000000001h-1.1400000000000001v1.1400000000000001h-1.1475v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M6.855 9.712499999999999h2.2874999999999996v1.1475H6.855Z" strokeWidth="0.75"></path><path d="M6.855 18.855h1.1475v2.2874999999999996H6.855Z" strokeWidth="0.75"></path><path d="M5.715 7.425000000000001h2.2874999999999996v1.1475H5.715Z" strokeWidth="0.75"></path><path d="M5.715 10.86h1.1400000000000001v2.2800000000000002H5.715Z" strokeWidth="0.75"></path><path d="m4.5675 14.287500000000001 0 -4.574999999999999 -1.1400000000000001 0 0 9.1425 -2.2874999999999996 0 0 1.1475 2.2874999999999996 0 0 1.1400000000000001 1.1400000000000001 0 0 -5.715 1.1475 0 0 -1.1400000000000001 -1.1475 0z" strokeWidth="0.75"></path><path d="M4.5675 8.5725h1.1475v1.1400000000000001H4.5675Z" strokeWidth="0.75"></path><path d="m4.5675 1.7175 0 3.4275 1.1475 0 0 1.1400000000000001 3.4275 0 0 -2.2874999999999996 -2.2874999999999996 0 0 -1.1400000000000001 -1.1400000000000001 0 0 -1.1400000000000001 -1.1475 0z" strokeWidth="0.75"></path><path d="M2.2874999999999996 21.142500000000002h1.1400000000000001v1.1400000000000001H2.2874999999999996Z" strokeWidth="0.75"></path><path d="M1.1400000000000001 22.2825h1.1475v1.1475H1.1400000000000001Z" strokeWidth="0.75"></path><path d="M0 17.715h1.1400000000000001v1.1400000000000001H0Z" strokeWidth="0.75"></path></g>
                            </svg>
                            <div>
                                <h5 className="font-semibold text-text font-bit text-xl sm:text-2xl leading-tight">
                                    {isEn ? 'Adaptability' : 'Adaptabilidad'}
                                </h5>
                                <p className="text-text text-base sm:text-lg mt-1 leading-snug">
                                    {isEn ? (
                                        <>When a new tool comes along or plans shift, <strong>I adapt quickly</strong>. <strong>Learning on the fly</strong> motivates me far more than sticking to the same routine.</>
                                    ) : (
                                        <>Si aparece una herramienta nueva o el plan cambia, <strong>me acomodo rápido</strong>. <strong>Aprender sobre la marcha</strong> me motiva más que seguir siempre igual.</>
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* Organización */}
                        <div className="w-full p-4 pixelbutton3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Content-Files-Sticky-Notepad-1--Streamline-Pixel" className='w-12 sm:w-14 fill-text shrink-0'>
                                <desc>Content Files Sticky Notepad 1 Streamline Icon: https://streamlinehq.com</desc>
                                <g><path d="m20.572499999999998 19.42875 0 1.1475 3.4275 0 0 -5.715 -1.1400000000000001 0 0 4.5675 -2.2874999999999996 0z" strokeWidth="0.75"></path><path d="M21.72 7.998749999999999h1.1400000000000001v6.862500000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M12.5775 20.576249999999998h7.995v1.1400000000000001H12.5775Z" strokeWidth="0.75"></path><path d="m19.4325 9.14625 -1.1400000000000001 0 0 7.995 -6.862500000000001 0 0 1.1475 8.0025 0 0 -9.1425z" strokeWidth="0.75"></path><path d="m4.574999999999999 22.856250000000003 8.0025 0 0 -1.1400000000000001 -6.862500000000001 0 0 -2.2874999999999996 5.715 0 0 -1.1400000000000001 -10.2825 0 0 -5.715 -1.1475 0 0 6.855 4.574999999999999 0 0 3.4275z" strokeWidth="0.75"></path><path d="M8.0025 14.861250000000002h4.574999999999999v1.1400000000000001h-4.574999999999999Z" strokeWidth="0.75"></path><path d="M8.0025 12.57375h6.855v1.1400000000000001h-6.855Z" strokeWidth="0.75"></path><path d="M8.0025 10.286249999999999h4.574999999999999v1.1475h-4.574999999999999Z" strokeWidth="0.75"></path><path d="M8.0025 7.998749999999999h6.855v1.1475h-6.855Z" strokeWidth="0.75"></path><path d="M3.435 12.57375h2.2800000000000002v2.2874999999999996H3.435Z" strokeWidth="0.75"></path><path d="M3.435 7.998749999999999h2.2800000000000002v2.2874999999999996H3.435Z" strokeWidth="0.75"></path><path d="m2.2874999999999996 3.4312500000000004 3.4275 0 0 2.2874999999999996 8.0025 0 0 -2.2874999999999996 5.715 0 0 5.715 1.1400000000000001 0 0 -1.1475 1.1475 0 0 -4.5675 -1.1475 0 0 -1.1475 -6.855 0 0 -1.1400000000000001 -8.0025 0 0 1.1400000000000001 -4.5675 0 0 10.290000000000001 1.1400000000000001 0 0 -9.1425z" strokeWidth="0.75"></path></g>
                            </svg>
                            <div>
                                <h5 className="font-semibold text-text font-bit text-xl sm:text-2xl leading-tight">
                                    {isEn ? 'Organization' : 'Organización'}
                                </h5>
                                <p className="text-text text-base sm:text-lg mt-1 leading-snug">
                                    {isEn ? (
                                        <>I like keeping everything clear: <strong>tasks, deadlines, and priorities</strong>. I use tools like <strong>Trello</strong>, <strong>Miro</strong>, and <strong>Notion</strong> to stay aligned with the team.</>
                                    ) : (
                                        <>Me gusta tener todo claro: <strong>tareas, fechas y prioridades</strong>. Uso herramientas como <strong>Trello</strong>, <strong>Miro</strong> o <strong>Notion</strong> para no perderme y que el equipo sepa en qué estamos.</>
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* Empatía */}
                        <div className="w-full p-4 pixelbutton3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="Business-Product-Target--Streamline-Pixel" className='w-12 sm:w-14 fill-text shrink-0'>
                                <desc>Business Product Target Streamline Icon: https://streamlinehq.com</desc>
                                <g><path d="M22.8525 9.1425H24v5.715h-1.1475Z" strokeWidth="0.75"></path><path d="m21.7125 2.2874999999999996 0 -2.2874999999999996 -1.1400000000000001 0 0 1.1400000000000001 -1.1475 0 0 1.1475 -1.1400000000000001 0 0 3.4275 3.4275 0 0 -1.1400000000000001 1.1400000000000001 0 0 -1.1475 1.1475 0 0 -1.1400000000000001 -2.2874999999999996 0z" strokeWidth="0.75"></path><path d="M21.7125 14.857499999999998h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M21.7125 6.855h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M20.572499999999998 17.145h1.1400000000000001v2.2874999999999996h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M19.424999999999997 19.4325h1.1475v1.1400000000000001H19.424999999999997Z" strokeWidth="0.75"></path><path d="M17.145 20.572499999999998h2.2800000000000002v1.1400000000000001h-2.2800000000000002Z" strokeWidth="0.75"></path><path d="M17.145 5.715h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M15.997499999999999 6.855h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M14.857499999999998 21.7125h2.2874999999999996v1.1475h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M14.857499999999998 10.290000000000001h1.1400000000000001v3.4275h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M14.857499999999998 8.0025h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M14.857499999999998 1.1400000000000001h2.2874999999999996v1.1475h-2.2874999999999996Z" strokeWidth="0.75"></path><path d="M13.71 13.7175h1.1475v1.1400000000000001h-1.1475Z" strokeWidth="0.75"></path><path d="M13.71 9.1425h1.1475v1.1475h-1.1475Z" strokeWidth="0.75"></path><path d="M9.1425 22.86h5.715V24h-5.715Z" strokeWidth="0.75"></path><path d="M12.57 10.290000000000001h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M10.2825 14.857499999999998h3.4275v1.1400000000000001h-3.4275Z" strokeWidth="0.75"></path><path d="M11.43 11.43h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M10.2825 8.0025h3.4275v1.1400000000000001h-3.4275Z" strokeWidth="0.75"></path><path d="M9.1425 0h5.715v1.1400000000000001h-5.715Z" strokeWidth="0.75"></path><path d="M9.1425 13.7175h1.1400000000000001v1.1400000000000001h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M9.1425 9.1425h1.1400000000000001v1.1475h-1.1400000000000001Z" strokeWidth="0.75"></path><path d="M6.855 21.7125h2.2874999999999996v1.1475H6.855Z" strokeWidth="0.75"></path><path d="M7.995 10.290000000000001h1.1475v3.4275h-1.1475Z" strokeWidth="0.75"></path><path d="M6.855 1.1400000000000001h2.2874999999999996v1.1475H6.855Z" strokeWidth="0.75"></path><path d="M4.5675 20.572499999999998h2.2874999999999996v1.1400000000000001H4.5675Z" strokeWidth="0.75"></path><path d="M4.5675 2.2874999999999996h2.2874999999999996v1.1400000000000001H4.5675Z" strokeWidth="0.75"></path><path d="m5.715 9.1425 1.1400000000000001 0 0 -2.2874999999999996 2.2874999999999996 0 0 -1.1400000000000001 6.855 0 0 -1.1400000000000001 -1.1400000000000001 0 0 -1.1475 -5.715 0 0 1.1475 -2.2874999999999996 0 0 1.1400000000000001 -1.1400000000000001 0 0 1.1400000000000001 -1.1475 0 0 2.2874999999999996 -1.1400000000000001 0 0 5.715 1.1400000000000001 0 0 2.2874999999999996 1.1475 0 0 1.1400000000000001 1.1400000000000001 0 0 1.1475 2.2874999999999996 0 0 1.1400000000000001 5.715 0 0 -1.1400000000000001 2.2874999999999996 0 0 -1.1475 1.1400000000000001 0 0 -1.1400000000000001 1.1400000000000001 0 0 -2.2874999999999996 1.1475 0 0 -5.715 -1.1475 0 0 -1.1400000000000001 -1.1400000000000001 0 0 6.855 -1.1400000000000001 0 0 2.2874999999999996 -1.1475 0 0 1.1400000000000001 -6.855 0 0 -1.1400000000000001 -2.2874999999999996 0 0 -2.2874999999999996 -1.1400000000000001 0 0 -5.715z" strokeWidth="0.75"></path><path d="M3.4275 19.4325h1.1400000000000001v1.1400000000000001H3.4275Z" strokeWidth="0.75"></path><path d="M3.4275 3.4275h1.1400000000000001V4.574999999999999H3.4275Z" strokeWidth="0.75"></path><path d="M2.2874999999999996 17.145h1.1400000000000001v2.2874999999999996H2.2874999999999996Z" strokeWidth="0.75"></path><path d="M2.2874999999999996 4.574999999999999h1.1400000000000001v2.2800000000000002H2.2874999999999996Z" strokeWidth="0.75"></path><path d="M1.1400000000000001 14.857499999999998h1.1400000000000001v2.2874999999999996H1.1400000000000001Z" strokeWidth="0.75"></path><path d="M1.1400000000000001 6.855h1.1400000000000001v2.2874999999999996H1.1400000000000001Z" strokeWidth="0.75"></path><path d="M0 9.1425h1.1400000000000001v5.715H0Z" strokeWidth="0.75"></path></g>
                            </svg>
                            <div>
                                <h5 className="font-semibold text-text font-bit text-xl sm:text-2xl leading-tight">
                                    {isEn ? 'Empathy' : 'Empatía'}
                                </h5>
                                <p className="text-text text-base sm:text-lg mt-1 leading-snug">
                                    {isEn ? (
                                        <>I always put myself in the shoes of the <strong>client and end user</strong> to understand their expectations and <strong>make their lives easier</strong> through what I build.</>
                                    ) : (
                                        <>Intento ponerme en el lugar del <strong>cliente o del usuario final</strong>. Eso me ayuda a entender qué esperan y cómo <strong>hacerles la vida más fácil</strong> con lo que desarrollo.</>
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* Atención al detalle */}
                        <div className="w-full p-4 pixelbutton3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" className='w-12 sm:w-14 text-text fill-current shrink-0'>
                                <path fill="currentColor" d="M29.72 23.625h-1.53V22.1h-1.52v-1.52h-1.53v-3.05h-1.52v3.05H22.1v1.52h-1.53v1.53h-3.04v1.52h3.04v1.52h1.53v1.53h1.52v1.52h1.52v1.52h4.58v-1.52h1.52v-4.57h-1.52Zm0 4.57h-1.53v-1.53h-1.52v-1.52h-1.53v-1.52h1.53v1.52h1.52v1.52h1.53Zm-4.58-18.29h1.53v7.62h-1.53Zm-1.52-3.05h1.52v3.05h-1.52Zm-1.52-1.52h1.52v1.52H22.1Zm-1.53 7.62h1.53v1.52h-1.53Zm0-9.14h1.53v1.52h-1.53Zm-1.52 10.66h1.52v1.53h-1.52Zm0-3.05h1.52v1.53h-1.52Zm-1.52 4.58h1.52v1.52h-1.52Zm0-6.1h1.52v1.52h-1.52Zm0-7.62h3.04v1.53h-3.04Zm-7.62 22.86h7.62v1.52H9.91Zm4.57-15.24H16v3.05h-1.52Zm-1.53 3.05h1.53v1.52h-1.53Zm-1.52 1.52h1.52v3.05h-1.52ZM9.91.765h7.62v1.52H9.91Zm-3.05 22.86h3.05v1.52H6.86Zm1.52-7.62h1.53v1.52H8.38Zm0-6.1h1.53v1.52H8.38Zm-1.52-7.62h3.05v1.53H6.86Zm0 12.19h1.52v1.53H6.86Zm0-3.05h1.52v1.53H6.86Zm-1.52 10.67h1.52v1.53H5.34Zm0-9.14h1.52v1.52H5.34Zm0-9.14h1.52v1.52H5.34Zm-1.53 16.76h1.53v1.52H3.81Zm0-15.24h1.53v1.52H3.81Zm-1.52 12.19h1.52v3.05H2.29Zm0-10.67h1.52v3.05H2.29ZM.76 9.905h1.53v7.62H.76Z"/>
                            </svg>
                            <div>
                                <h5 className="font-semibold text-text font-bit text-xl sm:text-2xl leading-tight">
                                    {isEn ? 'Attention to detail' : 'Atención al detalle'}
                                </h5>
                                <p className="text-text text-base sm:text-lg mt-1 leading-snug">
                                    {isEn ? (
                                        <>I care about both <strong>aesthetics and usability</strong>: from <strong>visual hierarchy</strong> and micro-finishes to ensuring every interaction feels <strong>fluid on any screen</strong>.</>
                                    ) : (
                                        <>Cuido tanto <strong>la estética como la usabilidad</strong>: desde la <strong>jerarquía visual</strong> y los pequeños acabados hasta que cada interacción funcione de <strong>forma fluida en cualquier pantalla</strong>.</>
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default About;