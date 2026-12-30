import type { Content } from "../content";

export const english = {
  meta: {
    name: "English",
    locale: "en",
    code: "en-US",
    title: "Sergio Beleña, Senior Platform Frontend Engineer",
    description:
      "Senior Platform Frontend Engineer at MrQ. Frontend architecture, shared components and testing practice, from Valencia to Helsinki to remote.",
  },
  nav: {
    label: "Main",
    home: "Back to the top",
    skip: "Skip to content",
    work: "Work",
    career: "Career",
    contact: "Contact",
    ask: "Ask",
    otherLanguage: "Español",
  },
  hero: {
    lead: "I build the frontend other teams build on.",
    role: "Senior Platform Frontend Engineer at MrQ, working remotely on Madrid time.",
    statement:
      "I set the architecture standards, shared components and testing practice for product tribes with 15+ engineers, so they can share code and release with confidence.",
  },
  work: {
    title: "Selected work",
    items: [
      {
        id: "mrq",
        company: "MrQ",
        years: "2025 to now",
        title: "One frontend platform under many product tribes",
        body: "Shared component libraries, tooling and architecture standards. Moving the teams to Jest, Cypress and Detox cut production incidents.",
        link: "More about MrQ",
      },
      {
        id: "relex",
        company: "RELEX",
        years: "2024 to 2025",
        title: "Workforce planning, from Elixir to React",
        body: "Backend features in Elixir and Phoenix, microservices in Node.js, and the React and Redux apps on top.",
        link: "More about RELEX",
      },
      {
        id: "blueprint",
        company: "Blueprint Genetics",
        years: "2023",
        title: "New genetic test panels, delivered on time",
        body: "A React frontend over PHP and Go services for the Nucleus system, with new integration tests.",
        link: "More about Blueprint Genetics",
      },
    ],
  },
  career: {
    title: "Seven teams, two countries, then anywhere",
    present: "now",
    visit: "Visit {company}",
    places: {
      valencia: {
        name: "Valencia",
        years: "2017 to 2022",
        body: "Where it started: financial software, then consultancy, then leading the frontend at an HR startup.",
      },
      helsinki: {
        name: "Helsinki",
        years: "2022 to 2025",
        body: "Three companies in under three years, working across the whole stack.",
      },
      remote: {
        name: "Remote",
        years: "2025 to now",
        body: "Same desk, wider reach: one platform under many product teams.",
      },
    },
    jobs: {
      pfs: {
        role: "Full-stack Developer",
        summary: "Software for the financial services sector.",
        points: [
          "Worked with clients to understand requirements and propose architecture.",
          "Solved big data problems with Java and OracleDB.",
          "Ran several applications at once, prioritizing work for different teams.",
        ],
      },
      sngular: {
        role: "Front-end Developer",
        summary: "Several projects at a digital transformation consultancy.",
        points: [
          "Mentored junior developers and acted as scrum master for the product team.",
          "Simplified the frontend architecture to make development and the app faster.",
          "Prioritized work across applications and took part in client meetings.",
        ],
      },
      sesame: {
        role: "Front-end Developer",
        summary: "Led frontend development at a fast-moving HR startup.",
        points: [
          "Built reusable components with the design team.",
          "Simplified the frontend architecture to make development and the app faster.",
          "Built REST APIs with Node.js, Express and Elasticsearch.",
          "Covered the application with Jest and Cypress tests.",
        ],
      },
      barona: {
        role: "Fullstack Consultant",
        summary: "Led a full-stack project as the client's main contact.",
        points: [
          "Built private REST APIs with Koa and TypeScript that bring training data together from several sources.",
          "Tested features across frontend and backend with Vitest.",
          "Delivered a documented application on a tight deadline.",
        ],
      },
      blueprint: {
        role: "Fullstack Consultant",
        summary: "New products and test panels for the Nucleus system.",
        points: [
          "Designed and built a React frontend over PHP and Go backends.",
          "Introduced integration tests with Robot Framework and improved unit tests.",
          "Delivered new panels and products on time.",
          "Advised on release planning and process.",
        ],
      },
      relex: {
        role: "Fullstack Consultant",
        summary: "Maintained and extended the Workforce Management system.",
        points: [
          "Built backend features in Elixir with Phoenix.",
          "Developed Node.js microservices.",
          "Designed and built frontend applications in React and Redux.",
        ],
      },
      mrq: {
        role: "Senior Platform Frontend Engineer",
        summary:
          "Frontend platform work across product tribes at a UK online entertainment company.",
        points: [
          "Set frontend architecture standards across tribes with 15+ engineers, improving code reuse and deployment consistency.",
          "Build and maintain shared component libraries and tooling.",
          "Drove adoption of testing with Jest, Cypress and Detox, reducing production incidents.",
          "Mentor engineers and run cross-team workshops on performance and frontend practice.",
        ],
      },
    },
  },
  contact: {
    title: "Write to me",
    copy: "Copy email",
    copied: "Copied",
  },
  ask: {
    title: "Search or ask about Sergio",
    placeholder: "Ask about my work",
    close: "Close",
    source: "Show me",
    note: "I wrote the suggested answers. AI answers use only my CV, run on Cloudflare, and can be wrong.",
    empty: "I haven't written an answer to that. Ask the AI, or me:",
    emptyLink: "Email me",
    ai: {
      ask: "Ask the AI",
      thinking: "Reading my CV…",
      label: "AI answer",
      error: "The AI can't answer right now. Ask me directly:",
    },
    groups: {
      ai: "AI",
      questions: "Questions",
      go: "Go to",
    },
    keywords: {
      go: "go open show section link",
    },
    stopWords:
      "a an the do does did you your i me my is are was were have has had of in on at to for with and or what which who how when where why can could would tell about sergio he his work worked working any much",
    answers: [
      {
        id: "mrq",
        question: "What do you do at MrQ?",
        answer:
          "I lead frontend platform work across several product tribes: architecture standards, shared component libraries, testing with Jest, Cypress and Detox, and mentoring.",
        keywords:
          "mrq now current currently today job role platform architecture remote uk",
        href: "#mrq",
      },
      {
        id: "backend",
        question: "Have you worked on the backend?",
        answer:
          "Yes. Elixir and Phoenix at RELEX, Node.js and Koa at Barona, and Java with OracleDB at PFS.",
        keywords:
          "backend back end fullstack full stack server api apis database elixir phoenix node nodejs koa java python php go golang oracle postgresql sql relex barona pfs",
        href: "#helsinki",
      },
      {
        id: "mobile",
        question: "Do you do mobile?",
        answer:
          "Yes. React Native is part of my current work at MrQ, tested with Detox.",
        keywords: "mobile native react app apps ios android detox phone",
        href: "#mrq",
      },
      {
        id: "testing",
        question: "How do you approach testing?",
        answer:
          "At MrQ I drove adoption of Jest, Cypress and Detox, which reduced production incidents. Before that: Robot Framework at Blueprint Genetics, Vitest at Barona, and Jest and Cypress at Sesame.",
        keywords:
          "test tests testing quality qa jest cypress detox vitest robot reliability incidents",
        href: "#mrq",
      },
      {
        id: "design-systems",
        question: "Have you built shared components?",
        answer:
          "Yes. Shared component libraries and tooling at MrQ, and reusable components built with the design team at Sesame.",
        keywords:
          "design system systems component components library libraries ui tokens css sesame shared reusable",
        href: "#work",
      },
      {
        id: "leadership",
        question: "Have you led or mentored people?",
        answer:
          "I mentor engineers and run cross-team workshops at MrQ. I led a project as the client's main contact at Barona, and mentored juniors and acted as scrum master at Sngular.",
        keywords:
          "lead leader leadership led mentor mentored mentoring manage manager management team scrum people workshop workshops junior sngular",
        href: "#mrq",
      },
      {
        id: "stack",
        question: "What is your main stack?",
        answer:
          "React, TypeScript, Next.js and React Native, on AWS. I have also worked in production with Vue, Elixir, Node.js, PHP and Java.",
        keywords:
          "stack tech technology technologies tools language languages framework frameworks skills react typescript javascript nextjs next vue aws astro frontend",
        href: "#career",
      },
      {
        id: "countries",
        question: "Which countries have you worked in?",
        answer:
          "Spain and Finland, and now a remote role with a UK company. I keep Madrid time.",
        keywords:
          "country countries location based live city spain valencia finland helsinki uk kingdom remote relocate timezone time zone madrid",
        href: "#career",
      },
      {
        id: "experience",
        question: "How long have you been doing this?",
        answer:
          "Professionally since July 2017, across seven companies: PFS, Sngular, Sesame, Barona, Blueprint Genetics, RELEX and MrQ.",
        keywords:
          "years long experience senior seniority since start started career history companies company cv resume",
        href: "#career",
      },
      {
        id: "education",
        question: "What did you study?",
        answer:
          "A Higher Technical Certificate. I have kept learning a little every day since.",
        keywords:
          "study studied education degree university school college certificate learn learning",
        href: "#contact",
      },
      {
        id: "hobbies",
        question: "What do you do outside work?",
        answer: "Video games, books and paddle tennis.",
        keywords:
          "outside hobby hobbies fun free personal life interests games gaming books reading sport paddle padel tennis",
        href: "#contact",
      },
    ],
  },
} as const satisfies Content;
