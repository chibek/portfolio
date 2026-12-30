import type { JobId, Place } from "../career";
import type { Answer } from "../ask";

interface WorkItem {
  id: JobId;
  company: string;
  years: string;
  title: string;
  body: string;
  link: string;
}

/** Every string on the page. Both locales must fill it in completely. */
export interface Content {
  meta: {
    name: string;
    locale: "en" | "es";
    code: string;
    title: string;
    description: string;
  };
  nav: {
    label: string;
    /** Names the tilde in the header, which links to the top. */
    home: string;
    skip: string;
    work: string;
    career: string;
    contact: string;
    ask: string;
    /** The link to the other language, written in that language. */
    otherLanguage: string;
  };
  hero: { lead: string; role: string; statement: string };
  work: { title: string; items: readonly WorkItem[] };
  career: {
    title: string;
    present: string;
    visit: string;
    places: Record<Place, { name: string; years: string; body: string }>;
    jobs: Record<
      JobId,
      { role: string; summary: string; points: readonly string[] }
    >;
  };
  contact: { title: string; copy: string; copied: string };
  ask: {
    title: string;
    placeholder: string;
    close: string;
    source: string;
    note: string;
    empty: string;
    emptyLink: string;
    ai: {
      /** The option that sends the question. */
      ask: string;
      thinking: string;
      label: string;
      error: string;
    };
    groups: { ai: string; questions: string; go: string };
    keywords: { go: string };
    stopWords: string;
    answers: readonly Answer[];
  };
}
