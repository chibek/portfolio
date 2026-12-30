import type { Locale } from "./i18n";

export const PLACES = ["valencia", "helsinki", "remote"] as const;
export type Place = (typeof PLACES)[number];

/** Facts that don't change with the language. The words live in the locales. */
export const JOBS = [
  {
    id: "pfs",
    company: "PFS",
    place: "valencia",
    start: "2017-07",
    end: "2020-02",
    link: "https://www.pfsgrupo.com/",
    tech: ["Java", "OracleDB", "React", "Python", "Node.js"],
  },
  {
    id: "sngular",
    company: "Sngular",
    place: "valencia",
    start: "2020-01",
    end: "2021-01",
    link: "https://www.sngular.com/",
    tech: ["React", "Java", "Scrum"],
  },
  {
    id: "sesame",
    company: "Sesame",
    place: "valencia",
    start: "2021-01",
    end: "2022-08",
    link: "https://www.sesametime.com/",
    tech: ["Vue", "TypeScript", "PHP", "Symfony", "Jest", "Cypress"],
  },
  {
    id: "barona",
    company: "Barona",
    place: "helsinki",
    start: "2022-08",
    end: "2023-07",
    link: "https://baronanordic.com/",
    tech: ["React", "Next.js", "Node.js", "Koa", "TypeScript", "AWS"],
  },
  {
    id: "blueprint",
    company: "Blueprint Genetics",
    place: "helsinki",
    start: "2023-07",
    end: "2024-01",
    link: "https://blueprintgenetics.com/",
    tech: ["React", "TypeScript", "PHP", "Go", "PostgreSQL", "AWS"],
  },
  {
    id: "relex",
    company: "RELEX",
    place: "helsinki",
    start: "2024-01",
    end: "2025-04",
    link: "https://www.relexsolutions.com/",
    tech: ["Elixir", "Phoenix", "Node.js", "React", "Redux", "Azure"],
  },
  {
    id: "mrq",
    company: "MrQ",
    place: "remote",
    start: "2025-04",
    end: undefined,
    link: "https://mrq.com/",
    tech: [
      "React",
      "React Native",
      "TypeScript",
      "Next.js",
      "AWS",
      "Jest",
      "Cypress",
      "Detox",
    ],
  },
] as const satisfies {
  id: string;
  company: string;
  place: Place;
  start: string;
  end: string | undefined;
  link: string;
  tech: readonly string[];
}[];

export type JobId = (typeof JOBS)[number]["id"];

export const CONTACT = {
  email: "sergi.bele@hotmail.com",
  github: "https://github.com/chibek",
  linkedin: "https://www.linkedin.com/in/sergio-bele%C3%B1a-boix-067158126/",
};

export function formatMonth(month: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T00:00:00Z`));
}
