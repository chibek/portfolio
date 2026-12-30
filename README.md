# Sergio Portfolio

```sh
pnpm install
```

```sh
pnpm dev
```

## Where things live

- `src/lib/i18n/locale/`: every word on the page, in English and Spanish
- `src/lib/career.ts`: companies, dates, links and tech
- `tailwind.config.mjs` and `src/styles/index.css`: the colours, type and spacing
- `src/lib/motion.ts`: smooth scrolling (Lenis), the tilde, the ground colour of each section

"Ask" first matches questions against the `ask.answers` list in each
locale. To teach it something new, add an entry there.

For anything else, visitors can ask the AI. `functions/api/ask.ts` sends the
question and the English CV facts to Cloudflare Workers AI. On the Workers Free
plan it can't cost anything: after 10,000 neurons a day it stops answering
until 00:00 UTC, and Ask offers the written answers and email instead. The Workers
Paid plan would charge beyond that. `pnpm dev` doesn't run it; `pnpm preview`
does, after `pnpm build` and `wrangler login`.

## Demo
https://sergio-belena.pages.dev/
