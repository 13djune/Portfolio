import React from 'react';

import Diana_1 from '../assets/img/Diana_1.png';
import Diana_2 from '../assets/img/Diana_2.png';
import Diana_3 from '../assets/img/Diana_3.png';
import Diana_4 from '../assets/img/Diana_4.png';
import Diana_5 from '../assets/img/Diana_5.png';
import Diana_6 from '../assets/img/Diana_6.png';
import Diana_7 from '../assets/img/Diana_7.png';

import DB_1 from '../assets/img/Home.png';
import DB_2 from '../assets/img/About_1.png';
import DB_3 from '../assets/img/About_2.png';
import DB_4 from '../assets/img/About_3.png';
import DB_5 from '../assets/img/About_4.png';
import DB_7 from '../assets/img/Explorar_1.png';
import DB_8 from '../assets/img/Explorar_2.png';
import DB_9 from '../assets/img/Explorar_filters.png';
import DB_10 from '../assets/img/Navegar_1.png';
import DB_11 from '../assets/img/Navegar_2_plat.png';
import DB_12 from '../assets/img/Walkthrough.png';
import DB_13 from '../assets/img/Exp_DB.mp4';

import alphegor1 from '../assets/img/ALPHEGOR.20.png';
import alphegor2 from '../assets/img/ALPHEGOR1.png';
import alphegor3 from '../assets/img/ALPHEGOR3.png';
import alphegor4 from '../assets/img/ALPHEGOR4.png';

import talsie1 from '../assets/img/TALSIE2.png';
import talsie2 from '../assets/img/TALSIE1.png';
import talsie3 from '../assets/img/TALSIE3.png';
import talsie4 from '../assets/img/TALSIE4.png';

import ESDMeet1 from '../assets/img/Comunidades_landing.png';
import ESDMeet2 from '../assets/img/Desktop_Feed_Chat.png';
import ESDMeet3 from '../assets/img/Desktop_Feed.png';
import ESDMeet4 from '../assets/img/PERFIL.png';

// Carga automática de las imágenes de Serenyx (Serenyx1.png, Serenyx2.png, etc.)
// presentes en src/assets/img sin romper la compilación si faltan en un entorno.
const loadSerenyxMedia = () => {
  try {
    const ctx = require.context('../assets/img', false, /serenyx.*\.(png|jpe?g|webp|gif)$/i);
    return ctx
      .keys()
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((key) => ({ type: 'image', src: ctx(key) }));
  } catch {
    return [];
  }
};

const serenyxMedia = loadSerenyxMedia();

// Renderiza de forma segura fragmentos **destacados** como <strong>
export const renderRichText = (text) => {
  if (!text || typeof text !== 'string') return text;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
};

export const projectsData = [
  {
    id: 1,
    title: 'DianaTcuida',
    description:
      'Ecosistema digital de **acompañamiento** para mujeres con cáncer de mama, integrando una **IA empática (Gemini)** para ofrecer apoyo emocional y contenido médico fiable.',
    role: 'Diseñadora UI/UX, Desarrolladora Frontend e Integradora de IA',
    team: 'Proyecto Freelance con agencia',
    tools: ['React', 'Tailwind CSS', 'Gemini API', 'Responsive Design', 'SEO', 'Mailchimp', 'GitHub'],
    time: 'Febrero 2026 - Actualidad',
    learned:
      'Aprendí a integrar **Inteligencia Artificial generativa** con un **enfoque humanista**, ajustando los prompts para que la tecnología no sea fría, sino una herramienta de **calidez y acompañamiento**.',
    media: [
      { type: 'image', src: Diana_1 },
      { type: 'image', src: Diana_2 },
      { type: 'image', src: Diana_3 },
      { type: 'image', src: Diana_4 },
      { type: 'image', src: Diana_5 },
      { type: 'image', src: Diana_6 },
      { type: 'image', src: Diana_7 },
    ],
    additionalText:
      'DIANA nace con una misión clara: proponer un **espacio con nombre propio y voz humana** donde la experiencia de la paciente se cruza con el **conocimiento de profesionales de la salud**. El objetivo es acompañar de forma honesta a mujeres con cáncer de mama, ayudándolas a entender cada fase del proceso para **reducir el miedo** y el sentimiento de soledad.\n\nPara lograr este **acompañamiento informado**, desarrollé una herramienta innovadora utilizando la **API de Gemini**. No es un simple chatbot médico, sino un **espacio seguro** diseñado para que las usuarias puedan expresarse. A través de una cuidadosa **ingeniería de prompts**, la IA ofrece un feedback acogedor y empático, actuando como una **voz fiable** dentro de un ecosistema que crece desde la confianza y no desde el ruido.',
    caseDetails: {
      problem:
        'Las pacientes oncológicas a menudo se enfrentan a un **exceso de información técnica fría** o desinformación en internet, lo que aumenta su **ansiedad y sensación de aislamiento**.',
      options:
        'Se consideró un blog estático o un foro tradicional, pero se detectó la necesidad de una **interacción más inmediata y privada** para momentos de vulnerabilidad.',
      decision:
        'Se integró la **API de Gemini** para crear un asistente conversacional capaz de **validar emociones** y ofrecer respuestas cálidas ("voz humana"), filtradas bajo criterios de **acompañamiento seguro**.',
      result:
        'Se construyó una **comunidad sólida** y un entorno diferenciado donde la tecnología sirve para **humanizar el proceso**, ofreciendo consuelo inmediato y redirigiendo a contenido profesional cuando es necesario.',
    },
    links: [
      { label: 'Sitio Web', url: 'https://dianatcuida.es/' },
      { label: 'Repositorio', url: 'https://github.com/13djune/DianaT' },
      { label: 'Instagram', url: 'https://www.instagram.com/dianatcuida/' },
    ],
    en: {
      description:
        'Digital **support ecosystem** for women with breast cancer, integrating an **empathetic AI (Gemini)** to provide emotional support and reliable medical content.',
      role: 'UI/UX Designer, Frontend Developer & AI Integrator',
      team: 'Freelance project with agency',
      time: 'February 2026 - Present',
      learned:
        'I learned to integrate **generative AI** with a **human-centered approach**, refining prompts so technology feels warm and supportive rather than cold.',
      additionalText:
        'DIANA was born with a clear mission: to offer a **space with its own name and a human voice**, where patient experiences meet **healthcare professionals’ knowledge**. The goal is to honestly support women going through breast cancer, helping them understand each stage to **reduce fear** and loneliness.\n\nTo deliver this **informed support**, I built an innovative experience powered by the **Gemini API**. Rather than a cold medical chatbot, it is a **safe space** where users can express themselves freely. Through careful **prompt engineering**, the AI offers warm, empathetic guidance as a **trusted voice** inside a community built on trust.',
      caseDetails: {
        problem:
          'Oncology patients often face **overwhelming technical jargon** or misinformation online, increasing **anxiety and feelings of isolation**.',
        options:
          'A static blog or traditional forum was considered, but we identified the need for a **more immediate, private interaction** during vulnerable moments.',
        decision:
          'We integrated the **Gemini API** to create a conversational companion able to **validate emotions** and deliver warm responses under **safe support guidelines**.',
        result:
          'We built a **strong community** and a distinct digital environment where technology **humanizes the journey**, providing immediate comfort and pointing to verified medical resources.',
      },
      links: [
        { label: 'Website', url: 'https://dianatcuida.es/' },
        { label: 'Repository', url: 'https://github.com/13djune/DianaT' },
        { label: 'Instagram', url: 'https://www.instagram.com/dianatcuida/' },
      ],
    },
  },
  {
    id: 2,
    title: 'Digital Bloom',
    description:
      'Un **autorretrato digital sensible** que transforma mis **datos personales** en una experiencia visual y poética, fomentando la reflexión sobre la identidad.',
    role: 'Diseñadora UX/UI y Desarrolladora Frontend',
    team: 'Proyecto Individual (TFM)',
    tools: ['React', 'Tailwind', 'JavaScript', 'Design Thinking', 'Netlify', 'GitHub', 'User Testing', 'Figma', 'Data Visualization', 'GSAP'],
    time: '5 meses (Mayo - Septiembre 2025)',
    learned:
      'Aprendí a manejar eficientemente **React** para crear una **experiencia web compleja y sensible**, dominando la gestión de estado y la arquitectura de componentes.',
    media: [
      { type: 'image', src: DB_1 },
      { type: 'image', src: DB_2 },
      { type: 'image', src: DB_3 },
      { type: 'image', src: DB_4 },
      { type: 'image', src: DB_5 },
      { type: 'image', src: DB_7 },
      { type: 'image', src: DB_8 },
      { type: 'image', src: DB_9 },
      { type: 'image', src: DB_10 },
      { type: 'image', src: DB_11 },
      { type: 'image', src: DB_12 },
      { type: 'video', src: DB_13 },
    ],
    additionalText:
      'Digital Bloom es mi **Trabajo de Fin de Máster**, centrado en explorar cómo nuestra **huella digital** puede convertirse en un **autorretrato sensible y artístico**. El objetivo principal era superar la visión fría y fragmentada de la identidad online, creando una experiencia visual que invitara a reflexionar sobre la relación entre las personas, la tecnología y la **privacidad de sus datos**.\n\nPara llevarlo a cabo, se aplicó la metodología **Design Thinking** de forma iterativa. Se estructuró la información en tres niveles (**"Deseo, Cuerpo y Rastro"**) y se diseñó y desarrolló un **prototipo funcional en React**, validado y perfeccionado mediante **pruebas directas con usuarios**.',
    caseDetails: {
      problem:
        'La **huella digital** suele percibirse de forma fría y fragmentada, sin un componente **artístico ni de reflexión personal**.',
      options:
        'Se evaluó desarrollar una app móvil o una web interactiva; también usar **GSAP** para la visualización o **React** para toda la estructura.',
      decision:
        'Se eligió **React** con validación mediante **pruebas directas con usuarios** para asegurar tanto la usabilidad como el **impacto emocional** de la interfaz.',
      result:
        'Se obtuvo un **prototipo web funcional** que transforma datos personales en una **visualización poética**, muy bien recibido en las validaciones y fiel al objetivo artístico.',
    },
    links: [
      { label: 'Sitio Web', url: 'https://dig1talbl0om.netlify.app/' },
      { label: 'Repositorio en GitHub', url: 'https://github.com/13djune/DigitalBloom' },
      { label: 'Memoria del proyecto', url: 'https://drive.google.com/file/d/1exdZzUYDHvLMoS7g58NCVrZstfkEAQBw/view' },
    ],
    en: {
      description:
        'A **sensitive digital self-portrait** transforming my **personal data** into a visual, poetic web experience that invites reflection on identity.',
      role: 'UX/UI Designer & Frontend Developer',
      team: "Individual Project (Master's Thesis)",
      time: '5 months (May - September 2025)',
      learned:
        'I mastered building a **complex, sensitive web experience in React**, strengthening my skills in state management and component architecture.',
      additionalText:
        'Digital Bloom is my **Master’s Thesis**, exploring how our **digital footprint** can become a **sensitive, artistic self-portrait**. The goal was to move beyond the cold, fragmented view of online identity by creating a visual journey that sparks reflection on people, technology, and **data privacy**.\n\nUsing an iterative **Design Thinking** methodology, I organized the narrative into three layers (**"Desire, Body, and Trace"**) and designed and built a **functional React prototype**, refined through **direct user testing**.',
      caseDetails: {
        problem:
          'Our **digital footprint** is usually perceived as cold and fragmented, lacking an **artistic or self-reflective dimension**.',
        options:
          'We weighed building a mobile app versus an interactive web experience, as well as **GSAP** visualizations paired with a full **React** architecture.',
        decision:
          'I chose **React** backed by **direct user testing** to balance usability with the interface’s **emotional impact**.',
        result:
          'Delivered a **working web prototype** that turns personal data into a **poetic visualization**, warmly received in validation sessions.',
      },
      links: [
        { label: 'Website', url: 'https://dig1talbl0om.netlify.app/' },
        { label: 'GitHub Repository', url: 'https://github.com/13djune/DigitalBloom' },
        { label: 'Project Thesis', url: 'https://drive.google.com/file/d/1exdZzUYDHvLMoS7g58NCVrZstfkEAQBw/view' },
      ],
    },
  },
  {
    id: 3,
    title: 'TALSIE',
    description:
      'Web corporativa y de **e-commerce** diseñada para cubrir las necesidades digitales de una **marca de productos**.',
    role: 'Diseñadora y Desarrolladora Frontend',
    team: 'Equipo de 5 personas',
    tools: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'GitHub', 'Netlify'],
    time: '3 semanas (Enero 2024)',
    learned:
      'Perfeccioné la implementación de **menús hamburguesa responsivos funcionales**, priorizando la **accesibilidad en móvil**.',
    media: [
      { type: 'image', src: talsie1 },
      { type: 'image', src: talsie2 },
      { type: 'image', src: talsie3 },
      { type: 'image', src: talsie4 },
    ],
    additionalText:
      'Un sitio web creado para cubrir las necesidades de una **marca de productos**, integrando secciones clave como una **galería de productos**, un **carrito de compras** e información de contacto.\n\nUtilizamos **Bootstrap** junto con **HTML, CSS y JavaScript**, coordinando el proyecto con **GitHub** y desplegándolo en **Netlify**. Mi trabajo consistió en liderar el **diseño principal** de todas las secciones, desarrollar la página de inicio y construir el **menú hamburguesa responsive**.',
    caseDetails: {
      problem:
        'Crear una **presencia digital completa** para una marca de productos con las secciones esenciales de **e-commerce** en un plazo reducido.',
      options:
        'Se consideró usar CSS puro o un framework como **Bootstrap**; se optó por Bootstrap para acelerar la maquetación y la **adaptabilidad responsive**.',
      decision:
        'Se decidió usar **Bootstrap** y enfocar mi trabajo en el **diseño principal** y la navegación móvil para garantizar una experiencia coherente.',
      result:
        'Se lanzó una **web funcional en Netlify**, con una **identidad de marca coherente** y un menú totalmente navegable en todos los dispositivos.',
    },
    links: [
      { label: 'Sitio Web', url: 'https://talsie.netlify.app' },
      { label: 'Repositorio en GitHub', url: 'https://github.com/13djune/TALSIE' },
    ],
    en: {
      description:
        'Corporate and **e-commerce website** designed to cover the core digital needs of a **product brand**.',
      role: 'Frontend Designer & Developer',
      team: 'Team of 5',
      time: '3 weeks (January 2024)',
      learned:
        'I refined the implementation of **accessible, responsive hamburger menus**, prioritizing smooth **mobile navigation**.',
      additionalText:
        'A complete website built for a **product brand**, featuring essential sections such as a **product gallery**, **shopping cart**, and contact page.\n\nWe used **Bootstrap** with **HTML, CSS, and JavaScript**, collaborating via **GitHub** and deploying to **Netlify**. My role focused on crafting the **main visual design** across all sections, building the landing page, and implementing the **responsive hamburger menu**.',
      caseDetails: {
        problem:
          'Build a **complete digital presence** for a product brand with core **e-commerce sections** within a tight deadline.',
        options:
          'We weighed plain CSS versus **Bootstrap**, selecting Bootstrap to speed up layout consistency and **responsive behavior**.',
        decision:
          'Adopted **Bootstrap** and concentrated my efforts on the **core visual design** and mobile navigation experience.',
        result:
          'Launched a **live Netlify website** with a **cohesive brand interface** and smooth navigation across every screen size.',
      },
      links: [
        { label: 'Website', url: 'https://talsie.netlify.app' },
        { label: 'GitHub Repository', url: 'https://github.com/13djune/TALSIE' },
      ],
    },
  },
  {
    id: 4,
    title: 'ALPHEGOR',
    description:
      'Web inmersiva del **proyecto de fin de carrera** de una estudiante de **diseño de moda** con estética futurista.',
    role: 'Desarrolladora Web Frontend',
    team: 'Colaboración Individual (Cliente Externo)',
    tools: ['HTML', 'CSS', 'JavaScript', 'GitHub', 'Netlify'],
    time: '3 semanas (Junio 2024)',
    learned:
      'Desarrollé la habilidad de **traducir una identidad visual futurista a código**, manteniendo en todo momento la **coherencia de marca**.',
    media: [
      { type: 'image', src: alphegor1 },
      { type: 'image', src: alphegor2 },
      { type: 'image', src: alphegor3 },
      { type: 'image', src: alphegor4 },
    ],
    additionalText:
      'Alphegor es una **marca de ropa** inspirada en un universo **futurista y diferencial**. Su propósito principal es ofrecer una **experiencia inmersiva** para explorar y comprender el imaginario del que nace la colección.\n\nSe desarrolló con **HTML, CSS y JavaScript**, gestionando el código en **GitHub** y publicando el sitio en **Netlify**. La versión responsiva quedó fuera del alcance inicial del encargo. Junio de 2024, Madrid.',
    caseDetails: {
      problem:
        'Crear una **experiencia web altamente estética e inmersiva** para el PFC de moda con un **enfoque futurista** en un plazo ajustado.',
      options:
        'Se valoró un desarrollo full-stack o un sitio estático a medida; se priorizó el **impacto visual** sobre la complejidad backend.',
      decision:
        'Se optó por **HTML, CSS y JS puros** para tener **control total sobre el diseño** y las animaciones, enfocando el alcance en escritorio.',
      result:
        'Se entregó un sitio web con **alta fidelidad conceptual**, que sirvió como un **portafolio inmersivo** para presentar la colección de moda.',
    },
    links: [
      { label: 'Sitio Web', url: 'https://alphegor.netlify.app' },
      { label: 'Repositorio en GitHub', url: 'https://github.com/13djune/ALPHEGOR' },
    ],
    en: {
      description:
        'Immersive showcase website created for a **fashion design graduation collection** with a bold **futuristic aesthetic**.',
      role: 'Frontend Web Developer',
      team: 'Individual Collaboration (External Client)',
      time: '3 weeks (June 2024)',
      learned:
        'I strengthened my ability to **translate a futuristic visual identity into code** while preserving full **brand consistency**.',
      additionalText:
        'Alphegor is a **clothing brand** rooted in a **futuristic, distinctive universe**. The website invites visitors into an **immersive experience** to explore the story and world behind the collection.\n\nBuilt with **HTML, CSS, and JavaScript**, versioned on **GitHub**, and deployed on **Netlify**. A responsive mobile version was outside the initial desktop scope. June 2024, Madrid.',
      caseDetails: {
        problem:
          'Deliver a **highly aesthetic, immersive web showcase** for a futuristic fashion graduation project on a tight schedule.',
        options:
          'We compared a full-stack setup with a bespoke static site, prioritizing **visual impact** over backend complexity.',
        decision:
          'Used pure **HTML, CSS, and JavaScript** for **complete creative control** over layout and animations on desktop.',
        result:
          'Delivered a **concept-faithful website** that served as an **immersive digital portfolio** for the fashion collection.',
      },
      links: [
        { label: 'Website', url: 'https://alphegor.netlify.app' },
        { label: 'GitHub Repository', url: 'https://github.com/13djune/ALPHEGOR' },
      ],
    },
  },
  {
    id: 5,
    title: 'Serenyx',
    description:
      'Una **aplicación móvil** enfocada en la **salud mental** y la **gestión cotidiana de emociones**.',
    role: 'Diseñadora UX/UI Principal',
    team: 'Proyecto Individual (TFG)',
    tools: ['Figma', 'User Persona', 'Prototipado de alta fidelidad', 'Test de usabilidad', 'Design Thinking', 'Investigación de usuarios'],
    time: '5 meses (Diseño Conceptual y Prototipado, Junio 2024)',
    learned:
      'Profundicé en el diseño de **interfaces sensibles y accesibles** para salud mental, aplicando principios de **psicología UX**.',
    media: serenyxMedia,
    additionalText:
      'Su propósito principal es ofrecer una **herramienta accesible** para gestionar problemas cotidianos, aprender sobre ellos y fomentar una **comunidad de apoyo**. La aplicación está pensada para personas que desean complementar su **bienestar mental** con métodos psicológicos respaldados, sin sustituir la terapia profesional.\n\nEn un contexto donde un alto porcentaje de la población convive con ansiedad o depresión, **Serenyx** emerge como una **solución práctica y cercana** para cuidar la salud mental en el día a día. Junio de 2024, Madrid.',
    caseDetails: {
      problem:
        'Existe una alta prevalencia de problemas de **salud mental** y falta una herramienta digital **práctica, accesible y empática** para la gestión emocional diaria.',
      options:
        'Se consideró una web responsive o una **app nativa**; se eligió aplicación móvil por la **inmediatez** y el acceso a funciones nativas.',
      decision:
        'Se priorizó la **accesibilidad y el flujo de usuario** mediante un **prototipo de alta fidelidad en Figma** validado con pruebas de usabilidad.',
      result:
        'Se generó un **prototipo navegable completo** que sienta las bases de una herramienta de apoyo emocional viable y centrada en la **experiencia de usuario (UX)**.',
    },
    links: [
      {
        label: 'Prototipo en Figma',
        url: 'https://www.figma.com/proto/RsHiPGhnRaycwWS3IDocga/Serenyx_Bel%C3%A9nCastillo?page-id=18%3A792&node-id=467-5730&node-type=frame&viewport=322%2C195%2C0.14&t=Y5xe8BBK1T6q6KGO-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=467%3A5730&show-proto-sidebar=1',
      },
    ],
    en: {
      description:
        'A **mobile application** designed to support **mental health** and **everyday emotional management**.',
      role: 'Lead UX/UI Designer',
      team: "Individual Project (Bachelor's Thesis)",
      tools: ['Figma', 'User Persona', 'High-Fidelity Prototyping', 'Usability Testing', 'Design Thinking', 'User Research'],
      time: '5 months (Concept Design & Prototyping, June 2024)',
      learned:
        'I went deep into designing **sensitive, accessible interfaces** for mental health by applying **UX psychology** principles.',
      additionalText:
        'Serenyx aims to provide an **accessible everyday tool** to navigate emotional challenges, learn practical coping strategies, and foster a **supportive community**. It is built for people looking to complement their **mental well-being** with evidence-based psychological techniques without replacing professional therapy.\n\nIn a context where anxiety and depression affect a large share of the population, **Serenyx** offers a **practical, approachable companion** for daily mental care. June 2024, Madrid.',
      caseDetails: {
        problem:
          'Mental health challenges are widespread, yet there is a shortage of **practical, accessible, empathetic** digital tools for daily emotional care.',
        options:
          'We evaluated a responsive web app versus a **native mobile app**, choosing mobile for **immediacy** and native device capabilities.',
        decision:
          'Prioritized **accessibility and user flow clarity** by building a **high-fidelity Figma prototype** validated through usability tests.',
        result:
          'Produced a **complete interactive prototype** laying the foundation for a viable, **UX-centered** emotional support app.',
      },
      links: [
        {
          label: 'Figma Prototype',
          url: 'https://www.figma.com/proto/RsHiPGhnRaycwWS3IDocga/Serenyx_Bel%C3%A9nCastillo?page-id=18%3A792&node-id=467-5730&node-type=frame&viewport=322%2C195%2C0.14&t=Y5xe8BBK1T6q6KGO-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=467%3A5730&show-proto-sidebar=1',
        },
      ],
    },
  },
  {
    id: 7,
    title: 'ESDMeet',
    description:
      'Una **plataforma digital** diseñada para optimizar la **comunicación interna** y fortalecer la **comunidad escolar**.',
    role: 'Diseñadora UX/UI',
    team: 'Equipo de 5 personas',
    tools: ['Figma', 'User Research', 'Diagramas de Flujo', 'Prototipado', 'Design Thinking', 'Arquitectura de la Información', 'Pruebas de Usabilidad'],
    time: '3 meses (Febrero - Abril 2025)',
    learned:
      'Practiqué el diseño de **sistemas de información complejos**, enfocándome en la **arquitectura de la información (AI)** para múltiples perfiles (**estudiante, docente y administración**).',
    media: [
      { type: 'image', src: ESDMeet1 },
      { type: 'image', src: ESDMeet2 },
      { type: 'image', src: ESDMeet3 },
      { type: 'image', src: ESDMeet4 },
    ],
    additionalText:
      'Este proyecto propone mejorar la comunicación en la escuela mediante una **plataforma interactiva** que ordena el **flujo de información** y facilita el contacto entre **estudiantes, docentes y administración**.\n\nAl eliminar barreras comunicativas, la plataforma busca reforzar el **sentido de comunidad**, fomentar la **colaboración** y construir un entorno digital más **accesible e inclusivo**.',
    caseDetails: {
      problem:
        'La **comunicación interna** en la escuela está fragmentada, dificultando el acceso a avisos clave y debilitando el **sentido de comunidad**.',
      options:
        'Se evaluó adoptar herramientas existentes (como Slack) o diseñar una **solución a medida**; se eligió diseñar a medida para cubrir **flujos específicos de la escuela**.',
      decision:
        'Se partió de una fase sólida de **User Research** y de **Arquitectura de la Información** para definir claramente los flujos de cada perfil.',
      result:
        'Se diseñó un **prototipo en Figma** con una arquitectura clara que resuelve la dispersión comunicativa y sirve como **base lista para desarrollo**.',
    },
    links: [
      {
        label: 'Prototipo en Figma',
        url: 'https://www.figma.com/proto/uuG3XtsRYQMQWLjQuyCamD/Prototipo_MDI?page-id=0%3A1&node-id=1-5524&viewport=-80%2C3%2C0.09&t=QyauFSjmlurNHo3z-1&scaling=scale-down-width&content-scaling=fixed',
      },
    ],
    en: {
      description:
        'A **digital platform** created to streamline **internal communication** and strengthen the **school community**.',
      role: 'UX/UI Designer',
      team: 'Team of 5',
      tools: ['Figma', 'User Research', 'User Flows', 'Prototyping', 'Design Thinking', 'Information Architecture', 'Usability Testing'],
      time: '3 months (February - April 2025)',
      learned:
        'I practiced designing **complex information systems**, focusing on **Information Architecture (IA)** across multiple roles (**students, faculty, and administration**).',
      additionalText:
        'ESDMeet reimagines school communication through an **interactive platform** that organizes the **flow of information** and connects **students, faculty, and staff** seamlessly.\n\nBy removing communication barriers, the platform strengthens the **sense of community**, encourages **collaboration**, and builds a more **accessible, inclusive** digital environment.',
      caseDetails: {
        problem:
          'Internal **school communication** was fragmented, making key updates hard to find and weakening the **sense of community**.',
        options:
          'We considered existing tools (such as Slack) versus a **tailored solution**, choosing a custom design to fit **school-specific workflows**.',
        decision:
          'Grounded the project in **User Research** and **Information Architecture** to map clear flows for every user profile.',
        result:
          'Delivered a **Figma prototype** with a clear structure that resolves communication silos and serves as a **development-ready foundation**.',
      },
      links: [
        {
          label: 'Figma Prototype',
          url: 'https://www.figma.com/proto/uuG3XtsRYQMQWLjQuyCamD/Prototipo_MDI?page-id=0%3A1&node-id=1-5524&viewport=-80%2C3%2C0.09&t=QyauFSjmlurNHo3z-1&scaling=scale-down-width&content-scaling=fixed',
        },
      ],
    },
  },
];

export const getLocalizedProject = (project, lang) => {
  if (!project || lang !== 'en' || !project.en) return project;
  return {
    ...project,
    ...project.en,
    tools: project.en.tools || project.tools,
    links: project.en.links || project.links,
    caseDetails: project.en.caseDetails || project.caseDetails,
  };
};

const getShortLabel = (label) => {
  const mapping = {
    'Sitio Web': 'Web',
    Website: 'Web',
    'Repositorio en GitHub': 'GitHub',
    'GitHub Repository': 'GitHub',
    'Memoria del proyecto': 'Memoria',
    'Project Thesis': 'Thesis',
    'Prototipo en Figma': 'Figma',
    'Figma Prototype': 'Figma',
  };
  return mapping[label] || label;
};

export const ProjectLinks = ({ links }) => {
  if (!links || links.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap justify-center gap-3 mt-4">
      {links.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="pixelbutton"
        >
          <span className="hidden lg:inline">{link.label}</span>
          <span className="inline lg:hidden">{getShortLabel(link.label)}</span>
        </a>
      ))}
    </div>
  );
};