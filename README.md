# DollarFar website redesign

The public website, six free retirement tools and admin dashboard for DollarFar.com.
Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

Use Node.js 20.19 or newer.

    npm ci
    npm run dev

## Build it

Set `VITE_GOOGLE_RECAPTCHA_SITE_KEY` in the hosting settings or a local `.env` file first.
Without it, the forms will not send. Never commit `.env`.

    npm run build

The finished site is written to `dist`.

## Where things are

- `src/site`: header, footer, page styles, consent banner and shared text
- `src/site/config.ts`: price, contact details, menu, tool list, videos and song
- `src/site/QuickLook.tsx` and `src/site/quickLook.ts`: the savings picture on the home page. It is a simple estimate, separate from the retirement simulator
- `src/site/calc.tsx`: the screen parts all six calculators share. It only displays figures; formulas stay in each tool
- `src/site/MeetingPlan.tsx` and `src/site/sessions.ts`: what the paid sessions include, and the questions suggested beside each result
- `src/site/answers.ts`: the prepared answers in Ask DollarFar. It is not a live chat or AI
- `src/site/personas.ts`: the example people. DollarFar and RetireHow each have their own list
- `src/site/rao.ts`: the facts about Rao, with their sources. Never name a client there
- `src/site/costEscape.ts`: the Money Stretch sums, matching RetireHow’s Cost Escape calculator
- `src/site/personas.ts`: the eight personas and the tool each one opens
- `src/site/PocHead.tsx`: the four Proof of Concept pages and their tabs
- Home pages for review: `/` (Home 1), `/home-2` and `/home-3`
- `src/site/planner.ts`: the four home page questions and the replies to them
- `src/site/GrowingGap.tsx`: the cost-of-waiting example on the home page (prices rise 3% a year, no investment growth)
- `src/site/guide.css`: the visual style, on top of `site.css`
- `src/site/site.css`: the design system. Text sizes (`--t1` to `--t7`) and spacing (`--s1` to `--s7`) are set once at the top
- `src/site/ToolTiles.tsx`: the small sample tools on the home page
- `src/site/seo.ts`: page titles and descriptions
- `src/Features/Tools`: the calculators. Their formulas are unchanged from the previous site
- `src/Features/POC/Components/HumanGuidance.tsx`: guided session payment and booking

## Before launch

- The local development site also uses the live server and live Stripe key. Do not enter a real card while testing.
- Test one booking from start to finish on a test server.
- Confirm tax, refund terms, mailing address and privacy policy wording.
