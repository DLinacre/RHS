# Ramsay Hunt – The Understanding Hub

> **Version 2.5** adds a real group-data figure for the hyperacusis topic (Sheldrake, Diehl & Schaette, Frontiers in Neurology 2015;6:105 – CC BY-SA 4.0 Commons rendition of a CC BY 4.0 source), the licensed LDL-vs-threshold chart used instead of the generic audiogram drawing, and re-labels the OpenStax vestibular labyrinth figure as detailed anatomy. **Version 2.4** adds two more licensed figures: Patrick J. Lynch / Yale CC BY 2.5 medical illustration of one-sided facial paralysis (`facial-movement`, replacing the hand-drawn approximation) and Beirowski et al. (BMC Neuroscience 2005) CC BY 2.0 confocal microscopy of Wallerian degeneration in peripheral nerve (`nerve-damage`, replacing the stylised drawing) – real degeneration biology, not a cartoon. **Version 2.0** adds two interactive anatomy explorers (`/anatomy`, `/anatomy/nerves`), an
> interactive "A day living with Ramsay Hunt syndrome" (`/day-in-life`), a stage-by-stage
> recovery timeline (`/recovery`), illustrated entry points on the redesigned homepage, and
> figures wired into knowledge and symptom topics. **Version 2.1** replaces the hand-drawn
> placeholder figures with properly licensed medical illustrations where reliable ones exist
> (Blausen Medical 2014 – free use with attribution; OpenStax Biology 2e – CC BY 4.0; Gray's
> Anatomy 1918 – public domain; Patrick J. Lynch / Yale – CC BY 2.5; Fred the Oyster –
> CC BY-SA 3.0; Worme et al. 2013 – CC BY 2.0). All images are stored locally under
> `/public/images/medical` (no hotlinking), carry meaningful alt text and a visible credit
> under each figure, and are catalogued on `/sources`. Interactive SVG explorers remain for
> the tap-to-explore anatomy experiences, now accompanied by real reference plates on
> `/anatomy` and `/anatomy/nerves`; figures state whether they are simplified or detailed
> anatomy. **Version 2.2** adds *Focus view* – a low-stimulation article mode (hides figures
> and related links, enlarges prose, keeps sources and urgent-care information visible) for
> very tired days, persisted locally on the device; precaches the medical illustrations so
> figures work offline; and adds a GitHub Actions CI workflow that runs typecheck, tests,
> build and the internal-link check on every push and pull request, plus `npm run verify` to
> run the same suite locally. **Version 2.3** adds a dedicated **Get support** page (`/support`):
> crisis lines (Samaritans, NHS 111 option 2, SHOUT), the charities worth ringing (Facial Palsy
> UK, RNID, Tinnitus UK, Changing Faces), work and money rights (Citizens Advice, ACAS, Access
> to Work), carer support, local service finder (Hub of Hope) and a "still lost? one thing to
> do" plan – plus catalogue entries for all of these in `/sources`, and a homepage card.

An accessible, interactive patient-support website and installable **Progressive Web App (PWA)** for people affected by **Ramsay Hunt Syndrome (RHS)** — and for the families, carers and healthcare supporters around them.

> **Not medical advice.** This site provides general educational information. It does not replace a professional medical assessment, diagnosis or treatment plan. Always speak to a qualified healthcare professional about your own situation, and never delay urgent medical care because of something you read here.

---

## What it does

- **An interactive starting point** — the homepage asks *“What would you like help understanding today?”* with 12 large selectable options (just diagnosed, hearing loss, tinnitus, facial nerve damage, dizziness, fatigue, long-term symptoms, benefits, carers and more). Each option leads to a guided learning pathway with progress tracking, saved locally on the visitor’s device — no account required.
- **Three reading levels everywhere** — every major subject in the library offers *Quick explanation*, *Plain English* and *More detail* as an easy switch, all written from reviewed source material (NHS, NICE CKS, NINDS, PubMed, Facial Palsy UK, RNID, ENT UK, GOV.UK and others).
- **A complete medical knowledge centre** — what RHS is, the varicella-zoster virus / shingles link, the facial nerve, herpes zoster oticus, how it differs from Bell’s palsy and ordinary shingles, early symptoms, diagnosis, treatment and an honest look at what is and isn’t known about long-term recovery.
- **A symptom library** — 24 symptom pages, each with eight required sections (what it means, relation to RHS, what happens in the body, everyday-life impact, support and treatment, who may help, what to discuss with your doctor, and when it may need urgent assessment). Symptoms are never automatically blamed on RHS.
- **A long-term living centre** — 20 practical guides for life after RHS (hearing loss, tinnitus, hearing aids, background noise, sleep, pacing, balance and falls, facial weakness, eye care, pain, independence, relationships and wellbeing), focused on realistic everyday solutions including the limits of available treatments and equipment.
- **Working personal tools (all stored locally on your device)**
  - **Symptom tracker** — 11 sliders (tinnitus, hearing, fatigue, sleep, dizziness, balance, headaches, pain, concentration, facial symptoms, everyday activities), daily entries, weekly summaries with plain-language averages, search/filter, edit, delete, CSV/JSON export, print. **No invented risk scores or diagnoses.**
  - **Health report generator** — six first-person document types (GP appointment summary, medical history summary, symptom and complication summary, everyday functional difficulties report, disability assessment preparation, personal statement). Built only from what you type; editable, copyable, printable, downloadable (.doc) and savable as drafts.
  - **Appointment preparation assistant** — tick what you want to discuss (symptoms, questions, records, treatments tried) and generate a short printable summary you can take to your appointment.
  - **Private dashboard** — saved learning progress, tracker overview, recent notes, upcoming appointments you enter yourself, saved questions and generated reports — useful without registration.
- **UK benefits and disability support** — PIP, Universal Credit and the Work Capability Assessment (LCW/LCWRA), fit notes, Equality Act 2010, Access to Work, carers’ support, and the differences between England, Scotland (Adult Disability Payment), Wales and Northern Ireland (nidirect). Written in plain language with genuine GOV.UK links, functional-impact examples (never copyable answers), and no exaggeration encouraged — eligibility is always described as depending on the rules and your individual circumstances.
- **Family, carers and children** — why symptoms may be invisible, how tinnitus and fatigue affect people, how to communicate, how to support without taking away independence, plus a child-friendly explanation.
- **Urgent guidance page** — clearly separated: **999 / A&E now** (e.g. FAST stroke signs, sudden hearing loss with other neurological signs, serious eye problems), **urgent same-day/111**, and **routine GP** — always erring on the side of seeking help.
- **Accessibility-first design** — see below.
- **PWA** — installable, with an offline-capable service worker precaching the core informational pages, a web app manifest, and icons.

## Accessibility (WCAG 2.2 AA target)

- Large, adjustable text (A / A+ control), excellent colour contrast in light **and dark** themes (`prefers-color-scheme` respected, plus manual toggle).
- **Simplified reading mode** (wider spacing, shorter measure, minimal decoration) for tired eyes and brains.
- **Read-aloud** with visible Play / Pause / Stop — never auto-starts, and if the browser’s speech synthesis is unavailable a clear explanation is shown instead.
- Keyboard navigable throughout with visible focus rings; skip-to-content link; reduced-motion respected (`prefers-reduced-motion`); large touch targets; semantic headings; labelled form controls; live regions for dynamic updates; no flashing content, no audio or video autoplay, no essential-information-in-colour.
- Automated accessibility testing with axe-core in CI (see Tests below). Manual keyboard and screen-reader spot checks are documented in the “Verification” section.

## Privacy and data storage — the short version

- **No account, ever.** Informational content is available without entering any personal data.
- Personal tracker entries, reports and appointment notes are stored **only in your browser’s localStorage** on your own device.
- **No personal health data is transmitted** to any server, third-party service, AI service or analytics. The site has no analytics and no advertising.
- You can **export everything** (JSON) and **delete everything** from the **Privacy** page (`/privacy`) — including a single “clear all site data” control.
- Nothing is encrypted at rest beyond what your browser/device provides; the site does not claim otherwise, because it is not needed: data never leaves your device.
- Clearing your browser’s site data (or using Incognito/Private mode) erases everything the site stored.
- The service worker caches static pages for offline use; it stores no personal data.

## Technology

- **Next.js 15** (App Router, static export) + **React 19** + **TypeScript** (strict)
- No backend, no database, no paid APIs or subscriptions. Cost to run: £0 beyond static hosting.
- Static export (`next build` → `out/`) — deployable to Vercel, GitHub Pages, Netlify, or any static host.
- Tests: **Vitest** + **React Testing Library** + **jsdom** + **axe-core**
- Service worker (hand-written, `public/sw.js`) — cache-first for static assets, network-first for pages with offline fallback, navigation pre-caching of key pages.

## Getting started

```bash
git clone <this-repo-url>
cd RHS
npm install
npm run dev        # http://localhost:3000
```

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build → static export in `out/` |
| `npm run typecheck` | Strict TypeScript check (`tsc --noEmit`) |
| `npm test` | Run the automated test suite (Vitest) |
| `npm run check:links` | Verify every internal link in `out/` resolves |
| `npm run check:external` | Request every external link found in `out/` and report status |

### Tests

The suite (`npm test`) covers:

- **Content integrity** — every referenced source ID exists; every inline `[[reference]]` resolves to a real page; all 24 symptom pages carry the eight required sections and an urgent-assessment note; all 12 pathways from the specification exist; quizzes and search index sanity checks.
- **Library logic** — storage round-trips and app-key scoping, tracker CRUD and date math, report generation (contains only user-entered text, em-dashes for blanks, per-type documents), appointment summaries, learning progress.
- **Components** — ContentRenderer block rendering, glossary vs broken-reference fallback, TopicView reading-level switching, Quiz feedback, ReadAloud (never auto-speaks; clear unavailable message), TrackerApp (save/delete/empty states/persistence across remounts), ReportApp, AppointmentApp.
- **Accessibility** — axe-core against the main interactive surfaces (tracker, report generator, appointment assistant, quiz, reading-level control, read-aloud).

### Deployment (Vercel)

1. Import the GitHub repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Next.js** (auto-detected). Build command `npm run build`, output directory `out` (auto-detected for static export).
3. Deploy. Subsequent pushes to `main` redeploy automatically.

Any static host works — e.g. `npx serve out` locally to preview the exact production artefacts.

## Medical sources and review policy

Every content topic lists its sources and a **last-reviewed date**, and each page distinguishes established evidence from limited or emerging evidence. Sourcing prioritised: **NHS** (conditions, services and live guidance pages), **NICE Clinical Knowledge Summaries**, **NINDS** (Bell’s palsy), **PubMed/NCBI** (primary research, e.g. Sweeney & Gilden’s reviews of RHS; antiviral + corticosteroid randomised trials), **Facial Palsy UK**, **RNID**, **Tinnitus UK**, **ENT UK**, **Stroke Association**, plus **GOV.UK** for benefits/rights. Every URL in `src/content/sources.ts` was fetched and verified on **9 December 2026**; `npm run check:external` re-requests them. Content is not a substitute for professional advice, and no recovery timelines or treatment outcomes are promised.

## Known limitations

- **Screenshots**: this build environment has no graphical browser, so no real screenshots are included here rather than fabricated ones. To capture accurate ones locally: `npm run build && npx serve out`, then screenshot the homepage, a pathway step, the tracker, the reports page and the urgent page, and drop them into `docs/screenshots/`.
- Speech synthesis (Read aloud) quality, voice choice and availability depend entirely on the visitor’s browser/OS; unsupported browsers get a clear “not available” message.
- Data persistence is per-browser/per-device (localStorage); clearing site data, using private/incognito mode, or switching devices starts empty. There is deliberately no account/sync: it would require transmitting health data off-device.
- The PWA service worker caches informational pages as they are visited/precached; dynamic tool state (tracker entries) is never cached or transmitted. Offline access covers the cached informational shell, not real-time external links.
- Benefit rates (PIP/ADP/ESA/SSP/Carer’s Allowance amounts) change every April; figures shown were checked against GOV.UK/mygov.scot on 9 December 2026 and pages link out for the current amounts. Always confirm before relying on them.
- Benefits information is general guidance, not legal or welfare-rights advice; Citizens Advice and a welfare-rights adviser can help with individual claims. Eligibility always depends on the relevant rules and personal circumstances.
- Ramsey Hunt Syndrome is rare; some cited literature is observational. Evidence-strength labels are provided per topic where relevant.
- This is an independent patient-support project, not an NHS or official medical service, and it is not endorsed by any health body.

## Licence and disclaimers

Content and code are provided for education and support. **If you think you may be having a stroke (face drooping, arm weakness, speech difficulty), call 999 now.** For any sudden change in hearing, vision, facial movement or balance, seek urgent medical assessment rather than waiting.
