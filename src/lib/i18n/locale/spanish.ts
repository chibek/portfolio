import type { Content } from "../content";

export const spanish = {
  meta: {
    name: "Español",
    locale: "es",
    code: "es-ES",
    title: "Sergio Beleña, ingeniero sénior de plataforma frontend",
    description:
      "Ingeniero sénior de plataforma frontend en MrQ. Arquitectura, componentes compartidos y testing, de Valencia a Helsinki y al trabajo en remoto.",
  },
  nav: {
    label: "Principal",
    home: "Volver arriba",
    skip: "Saltar al contenido",
    work: "Trabajo",
    career: "Trayectoria",
    contact: "Contacto",
    ask: "Pregunta",
    otherLanguage: "English",
  },
  hero: {
    lead: "Construyo el frontend sobre el que construyen otros equipos.",
    role: "Ingeniero sénior de plataforma frontend en MrQ, en remoto y con horario de Madrid.",
    statement:
      "Defino los estándares de arquitectura, los componentes compartidos y las prácticas de testing de tribus de producto con más de 15 ingenieros, para que compartan código y desplieguen con confianza.",
  },
  work: {
    title: "Trabajo destacado",
    items: [
      {
        id: "mrq",
        company: "MrQ",
        years: "De 2025 a hoy",
        title: "Una plataforma frontend para muchas tribus de producto",
        body: "Librerías de componentes compartidos, herramientas y estándares de arquitectura. Adoptar Jest, Cypress y Detox redujo los incidentes en producción.",
        link: "Más sobre MrQ",
      },
      {
        id: "relex",
        company: "RELEX",
        years: "De 2024 a 2025",
        title: "Planificación de personal, de Elixir a React",
        body: "Backend en Elixir y Phoenix, microservicios en Node.js y las aplicaciones en React y Redux.",
        link: "Más sobre RELEX",
      },
      {
        id: "blueprint",
        company: "Blueprint Genetics",
        years: "2023",
        title: "Nuevos paneles genéticos, entregados a tiempo",
        body: "Un frontend en React sobre servicios PHP y Go para el sistema Nucleus, con nuevas pruebas de integración.",
        link: "Más sobre Blueprint Genetics",
      },
    ],
  },
  career: {
    title: "Siete equipos, dos países y, ahora, cualquier lugar",
    present: "hoy",
    visit: "Visitar {company}",
    places: {
      valencia: {
        name: "Valencia",
        years: "De 2017 a 2022",
        body: "Donde empezó todo: software financiero, después consultoría y después liderar el frontend en una startup de RR. HH.",
      },
      helsinki: {
        name: "Helsinki",
        years: "De 2022 a 2025",
        body: "Tres empresas en menos de tres años, trabajando en todo el stack.",
      },
      remote: {
        name: "Remoto",
        years: "De 2025 a hoy",
        body: "El mismo escritorio, más alcance: una plataforma para muchos equipos de producto.",
      },
    },
    jobs: {
      pfs: {
        role: "Desarrollador full-stack",
        summary: "Software para el sector de servicios financieros.",
        points: [
          "Trabajé con clientes para entender los requisitos y proponer arquitecturas.",
          "Resolví problemas de big data con Java y OracleDB.",
          "Llevé varias aplicaciones a la vez, priorizando tareas para distintos equipos.",
        ],
      },
      sngular: {
        role: "Desarrollador frontend",
        summary:
          "Varios proyectos en una consultora de transformación digital.",
        points: [
          "Mentoricé a desarrolladores júnior y actué como scrum master del equipo de producto.",
          "Simplifiqué la arquitectura frontend para acelerar el desarrollo y la aplicación.",
          "Prioricé tareas entre aplicaciones y participé en reuniones con clientes.",
        ],
      },
      sesame: {
        role: "Desarrollador frontend",
        summary: "Lideré el desarrollo frontend en una startup de RR. HH.",
        points: [
          "Construí componentes reutilizables con el equipo de diseño.",
          "Simplifiqué la arquitectura frontend para acelerar el desarrollo y la aplicación.",
          "Construí APIs REST con Node.js, Express y Elasticsearch.",
          "Cubrí la aplicación con pruebas en Jest y Cypress.",
        ],
      },
      barona: {
        role: "Consultor full-stack",
        summary:
          "Lideré un proyecto full-stack como contacto principal del cliente.",
        points: [
          "Creé APIs REST privadas con Koa y TypeScript que reúnen datos de formación de varias fuentes.",
          "Probé las funcionalidades de frontend y backend con Vitest.",
          "Entregué una aplicación documentada con un plazo ajustado.",
        ],
      },
      blueprint: {
        role: "Consultor full-stack",
        summary: "Nuevos productos y paneles para el sistema Nucleus.",
        points: [
          "Diseñé y construí un frontend en React sobre backends en PHP y Go.",
          "Introduje pruebas de integración con Robot Framework y mejoré las unitarias.",
          "Entregué nuevos paneles y productos a tiempo.",
          "Asesoré en la planificación de releases y los procesos.",
        ],
      },
      relex: {
        role: "Consultor full-stack",
        summary:
          "Mantuve y amplié el sistema de gestión de personal (Workforce Management).",
        points: [
          "Construí funcionalidades de backend en Elixir con Phoenix.",
          "Desarrollé microservicios en Node.js.",
          "Diseñé y construí aplicaciones frontend en React y Redux.",
        ],
      },
      mrq: {
        role: "Ingeniero sénior de plataforma frontend",
        summary:
          "Plataforma frontend para varias tribus de producto en una empresa británica de entretenimiento online.",
        points: [
          "Definí estándares de arquitectura frontend en tribus con más de 15 ingenieros, mejorando la reutilización de código y la consistencia de los despliegues.",
          "Construyo y mantengo librerías de componentes compartidos y herramientas.",
          "Impulsé la adopción de testing con Jest, Cypress y Detox, reduciendo incidentes en producción.",
          "Mentorizo a ingenieros y doy talleres entre equipos sobre rendimiento y prácticas de frontend.",
        ],
      },
    },
  },
  contact: {
    title: "Escríbeme",
    copy: "Copiar email",
    copied: "Copiado",
  },
  ask: {
    title: "Busca o pregunta sobre Sergio",
    placeholder: "Pregunta sobre mi trabajo",
    close: "Cerrar",
    source: "Enséñamelo",
    note: "He escrito las respuestas sugeridas. Las de la IA usan solo mi CV, se generan en Cloudflare y pueden fallar.",
    empty: "No he escrito una respuesta para eso. Pregunta a la IA, o a mí:",
    emptyLink: "Escríbeme",
    ai: {
      ask: "Pregunta a la IA",
      thinking: "Leyendo mi CV…",
      label: "Respuesta de la IA",
      error: "La IA no puede responder ahora. Pregúntame directamente:",
    },
    groups: {
      ai: "IA",
      questions: "Preguntas",
      go: "Ir a",
    },
    keywords: {
      go: "ir abrir ver seccion enlace",
    },
    stopWords:
      "el la los las un una unos unas de del en a al y o con por para que cual cuales quien como cuando donde es son eres fue ha has he tu tus tienes haces hecho sobre me mi te se lo sergio trabajo trabajas trabajado algun alguna puedes",
    answers: [
      {
        id: "mrq",
        question: "¿Qué haces en MrQ?",
        answer:
          "Lidero la plataforma frontend para varias tribus de producto: estándares de arquitectura, librerías de componentes compartidos, testing con Jest, Cypress y Detox, y mentoría.",
        keywords:
          "mrq ahora actual actualmente hoy puesto rol plataforma arquitectura remoto",
        href: "#mrq",
      },
      {
        id: "backend",
        question: "¿Has trabajado en backend?",
        answer:
          "Sí. Elixir y Phoenix en RELEX, Node.js y Koa en Barona, y Java con OracleDB en PFS.",
        keywords:
          "backend back fullstack full stack servidor api apis base datos elixir phoenix node nodejs koa java python php go golang oracle postgresql sql relex barona pfs",
        href: "#helsinki",
      },
      {
        id: "mobile",
        question: "¿Haces desarrollo móvil?",
        answer:
          "Sí. React Native es parte de mi trabajo actual en MrQ, con pruebas en Detox.",
        keywords: "movil moviles native react app apps ios android detox",
        href: "#mrq",
      },
      {
        id: "testing",
        question: "¿Cómo enfocas el testing?",
        answer:
          "En MrQ impulsé la adopción de Jest, Cypress y Detox, lo que redujo los incidentes en producción. Antes: Robot Framework en Blueprint Genetics, Vitest en Barona, y Jest y Cypress en Sesame.",
        keywords:
          "test tests testing pruebas calidad qa jest cypress detox vitest robot fiabilidad incidentes",
        href: "#mrq",
      },
      {
        id: "design-systems",
        question: "¿Has creado componentes compartidos?",
        answer:
          "Sí. Librerías de componentes y herramientas en MrQ, y componentes reutilizables con el equipo de diseño en Sesame.",
        keywords:
          "sistema sistemas diseno componente componentes libreria librerias ui tokens css sesame compartidos reutilizables",
        href: "#work",
      },
      {
        id: "leadership",
        question: "¿Has liderado o mentorizado a gente?",
        answer:
          "En MrQ mentorizo a ingenieros y doy talleres entre equipos. En Barona lideré un proyecto como contacto principal del cliente, y en Sngular mentoricé a júniors y actué como scrum master.",
        keywords:
          "liderar liderazgo lider liderado mentor mentoria mentorizado gestion gestionar equipo equipos scrum personas talleres junior sngular",
        href: "#mrq",
      },
      {
        id: "stack",
        question: "¿Cuál es tu stack principal?",
        answer:
          "React, TypeScript, Next.js y React Native, sobre AWS. También he trabajado en producción con Vue, Elixir, Node.js, PHP y Java.",
        keywords:
          "stack tecnologia tecnologias herramientas lenguaje lenguajes framework frameworks habilidades react typescript javascript nextjs next vue aws astro frontend",
        href: "#career",
      },
      {
        id: "countries",
        question: "¿En qué países has trabajado?",
        answer:
          "En España y Finlandia, y ahora en remoto para una empresa británica. Sigo el horario de Madrid.",
        keywords:
          "pais paises ubicacion vives ciudad espana valencia finlandia helsinki reino unido remoto horario zona horaria madrid",
        href: "#career",
      },
      {
        id: "experience",
        question: "¿Cuánto tiempo llevas en esto?",
        answer:
          "Profesionalmente desde julio de 2017, en siete empresas: PFS, Sngular, Sesame, Barona, Blueprint Genetics, RELEX y MrQ.",
        keywords:
          "anos tiempo experiencia senior desde empezaste trayectoria carrera historia empresas empresa cv curriculum",
        href: "#career",
      },
      {
        id: "education",
        question: "¿Qué estudiaste?",
        answer:
          "Un título de Técnico Superior. Desde entonces sigo aprendiendo un poco cada día.",
        keywords:
          "estudiar estudiaste estudios educacion carrera universidad titulo formacion aprender",
        href: "#contact",
      },
      {
        id: "hobbies",
        question: "¿Qué haces fuera del trabajo?",
        answer: "Videojuegos, libros y pádel.",
        keywords:
          "fuera hobby hobbies aficiones ocio personal vida intereses juegos videojuegos libros leer deporte padel",
        href: "#contact",
      },
    ],
  },
} as const satisfies Content;
