import { JOBS } from "./career";
import { english } from "./i18n/locale/english";

/** Everything the page says about Sergio, as plain text for the AI. */
export function facts() {
  const { hero, career, ask } = english;
  const jobs = [...JOBS]
    .reverse()
    .map(({ id, company, place, start, end, tech }) => {
      const { role, summary, points } = career.jobs[id];
      return [
        `${role} at ${company}, ${career.places[place].name}, ${start} to ${end ?? "now"}. ${summary}`,
        ...points.map((point) => `- ${point}`),
        `Tech: ${tech.join(", ")}.`,
      ].join("\n");
    });
  const answers = ask.answers.map(
    ({ question, answer }) => `Q: ${question}\nSergio: ${answer}`,
  );
  return [hero.role, hero.statement, ...jobs, ...answers].join("\n\n");
}
