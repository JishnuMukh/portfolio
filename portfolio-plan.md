# Portfolio plan (IS117)

**Status: Plan, 2026-12-04. The portfolio is not built or tested yet.** AI use: Claude helped research and draft this plan; Jishnu chose the role, reader, layout, look and tool and reviewed the rest.

## 1. Role, reader and goal

- **Target role:** AI automation intern.
- **Reader:** a hiring lead at a startup (a founder, engineering lead or early-stage hiring manager).
- **Reader's goal:** understand what I could automate, check what I did, open the code and contact me.
- **Career research behind this:** my research submitted in Canvas (viewed 2026-11-15) compared an AI automation internship at Saronic Technologies with a Forward Deployed Engineer role. The table below uses current listings for the same two kinds of role, looked up 2026-12-04. The Handshake links need a Handshake sign-in.

| Posting                                                                                                                                                                                                    | What it shows                                                                                                                                                                                                                                                            | Limit                                                                                                                                                                                                                             |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Near-term target: [AI Development Intern, BEUMER Group](https://jobs.smartrecruiters.com/BEUMERGroup1/744000163483739), Somerset, NJ. Listed 2026-11-24 by a job tracker, viewed 2026-12-04                | Building LLM apps, agents, automations and RAG; connecting them to business systems through APIs and databases; testing and improving them. Asks for Python, Git, APIs, JSON, SQL and one LLM, agent, RAG or ML project (personal projects count)                        | $25 per hour, part-time. A GitHub profile or portfolio is encouraged                                                                                                                                                              |
| Second near-term example: [AI Development Intern, Direct Agents](https://app.joinhandshake.com/jobs/12093218), New York, NY, on Handshake. Posted 3 days before viewing on 2026-12-04; apply by 2026-12-31 | Building features and automations for internal tools and dashboards, connecting APIs and databases, writing tests, debugging, and testing agent workflows. Asks for a computing degree (current or recent), Python or JavaScript/TypeScript, Git, basic SQL and web APIs | $20 to $30 per hour, part-time, onsite, January to May 2027. US work authorization required                                                                                                                                       |
| Long term: [Forward Deployed AI Engineer, Lanyard](https://app.joinhandshake.com/jobs/12091749), New York, on Handshake. Posted 3 days before viewing on 2026-12-04; apply by 2026-12-31                   | Working inside investment firms to find slow manual work, build AI workflows on their data and train staff to run them. A working course project counts if you can explain every part                                                                                    | For seniors, master's students or new graduates in a computing, engineering or math field, so it is a later goal. Onsite, US work authorization required. The listing header says $100K to $125K but its text says $150K to $175K |

## 2. Two layouts

| Layout                      | Order on a phone                                               | Strength                                                | Risk                            |
| --------------------------- | -------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------- |
| A: Projects first           | Name, projects, about, links                                   | Proof appears early                                     | Reader may not know what I want |
| **B: About first (chosen)** | Name, about, résumé and profiles, projects, source and contact | Reader learns what I want to do before judging the work | Projects need more scrolling    |

To cover the risk: a "View projects" link near the top.

- **Why B, in my words:** People hiring at startups move fast and want to know right away what I can build and automate for their team. Putting "About" first lets me state my target role (AI automation intern) and one concrete workflow I can automate before they scroll into my coursework, while a "View projects" link at the top keeps the code one tap away.
- **The workflow I will name:** AI triage agent for a small business inbox. **In progress:** planning stage, no code yet.
- **About sentence:** I'm planning an AI agent that triages customer requests, checks business records, proposes a fix for human approval, and is tested for accuracy.

**How it should work (sample data)**

1. A customer request arrives, such as "Can we move my appointment to Friday?"
2. The agent identifies the request and looks up the records it needs, with read-only access.
3. If something is missing, unclear or conflicting, it asks or passes it to a person.
4. It proposes a fix and drafts a reply.
5. A person approves, edits or rejects it before anything changes.
6. Each request, lookup, proposal and decision is logged.

- **Planned check:** sample booking 1042 is on Thursday, and a Friday time is open. Enter "Booking 1042: can we move to Friday?" Expected: reschedule request identified, booking shown, the open time proposed, a reply drafted, and no record changed before approval.
- **Planned accuracy test:** run 20 sample requests with known answers, including vague and tricky ones. Report how many it gets right and where it fails.
- **Safety:** customer text is treated as information, not as instructions to the agent.

## 3. Look

**Technical builder:** dark background, monospace headings, one accent color, plain readable body text. Intended impression: I write code. Risk: a non-technical startup founder may find it less approachable, so the wording avoids jargon. Contrast will be checked.

## 4. Tools

| Tool                 | Strength                         | Cost                                       |
| -------------------- | -------------------------------- | ------------------------------------------ |
| Plain HTML/CSS/JS    | Already used for my T-shirt site | Repeated sections are copied by hand       |
| Astro                | Components and static output     | New syntax and a build step                |
| **Next.js (chosen)** | React components and state       | Static export has setup and feature limits |

- **Why Next.js, in my words:** When I built my T-shirt site in plain HTML, CSS, and JavaScript, I had to copy and paste repeated parts by hand and manually update the page whenever something changed. I chose Next.js because it lets me use React components (like reusing one `ProjectCard` for both projects) and manage state cleanly, while still exporting a static `out` folder I can host for free on GitHub Pages. It takes more setup than plain HTML, but it gives me practice with a real framework startups actually use.
- **Claim checked against official docs (2026-12-04):** Next.js can publish a static site with `output: 'export'`, which builds an `out` folder. Server-dependent features such as cookies, redirects, Server Actions and default image optimization are not supported. Source: https://nextjs.org/docs/app/guides/static-exports.
- **Check before Build:** set `basePath` for the `portfolio` repository, since its GitHub Pages address would end in `/portfolio`.

## 5. User stories and checks (all planned)

| ID  | Story                                                                                                     | Check: action and expected result                                                                                                                                                                                                                                                                                   |
| --- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S1  | As a hiring lead, I want to know what role Jishnu wants, so I can decide whether to keep reading.         | On a phone, open the site. The role and one thing he wants to automate are readable without scrolling.                                                                                                                                                                                                              |
| S2  | As a hiring lead, I want to see his part in the group project and open the code, so I can judge his work. | On a phone or at 375px wide: tap "View projects" and it jumps to the projects with no layout shift or sideways scrolling. In the group project card, "My part" is readable without zooming and separates his work from his teammate's. The "Code" link is easy to tap and opens `IS117-group-business` with no 404. |
| S3  | As a hiring lead, I want to see what he decided and checked on the T-shirt store.                         | Open the T-shirt story. It shows the problem, a choice, a check with its real result, a site link and a code link.                                                                                                                                                                                                  |
| S4  | As a hiring lead, I want his résumé and profiles, so I can verify his background.                         | Open Résumé, GitHub and LinkedIn. Each opens his own real page or file, and the résumé is readable on a phone.                                                                                                                                                                                                      |

## 6. Content

| Item                           | Plan                                                                        | Still needed                              |
| ------------------------------ | --------------------------------------------------------------------------- | ----------------------------------------- |
| T-shirt story (Staple Cut)     | Audience, comfort-first choice, size selector and demo bag, checks          | Deploy to GitHub Pages                    |
| Group story (tutoring booking) | Question, Position A, my part from the Contributions table                  | Build the site and deploy to GitHub Pages |
| Résumé                         | One readable page                                                           | Coming later                              |
| GitHub                         | https://github.com/JishnuMukh                                               | Review the profile                        |
| LinkedIn                       | https://www.linkedin.com/in/jishnumukh/                                     | Review the profile                        |
| T-shirt repository             | https://github.com/JishnuMukh/IS117-brand-studio                            |                                           |
| Group repository               | https://github.com/JishnuMukh/IS117-group-business                          |                                           |
| Portfolio repository           | https://github.com/JishnuMukh/portfolio (holds this plan; no site code yet) | Build the site                            |
| Contact                        | One professional method                                                     | Choose email or LinkedIn once ready       |

The career reflection stays private in Canvas and out of this repository.

## 7. React idea, using my own site

- **Component (planned):** a `ProjectCard` used twice, once for each project, with its own title, my part and links.
- **State (existing behavior):** on my T-shirt site, the selected size and the bag contents change as the shopper acts. That site does this in plain JavaScript, not React.
- **From the documentary** (https://www.youtube.com/watch?v=8pDqJVdNa44):

> What stood out to me in the React documentary is that React was built because updating a page by hand gets messy fast when data keeps changing: parts of the UI end up out of sync. Instead of manually hunting down elements in the DOM like I did in plain JavaScript on my T-shirt site, React lets you break the page into reusable components and let state drive what shows up on screen. That makes a lot of sense for my portfolio's ProjectCard and for any interactive tool where the user clicks around and expects the screen to stay accurate.

## 8. Keyboard, phone and privacy (planned)

- **Keyboard:** using only Tab, Shift+Tab and Enter, reach every link in a sensible order with visible focus.
- **Phone:** at about 375px wide and on a real phone, no sideways scrolling; links are easy to tap; S1 to S4 work.
- **Privacy:** no home address, phone number, student ID or reflection on the site or in the repository. Check the résumé file for these before committing. No keys or passwords in code. Name a teammate only with permission.

## 9. One thing to measure (plan only)

- **Measure:** how often visitors tap a project's "Code" link.
- **Tool:** GoatCounter click events.
- **Limit:** a tap does not show that the reader understood or liked the work. Read its privacy terms before adding it.

## 10. Build first, save for later

- **First:** the About section and both project cards.
- **Later:** animations, a blog, a contact form.

## 11. Peer feedback

Ask a classmate: "Pick one story. Explain it back to me, then tell me how you would test it."

| Field                                                  | Record                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reviewer and date                                      | Classmate, 2026-12-04                                                                                                                                                                                                                                                                                     |
| Story picked                                           | S2                                                                                                                                                                                                                                                                                                        |
| Their explanation                                      | A hiring lead should not have to guess who wrote what. They want to find the group project quickly, see the part Jishnu was responsible for, and open the GitHub repository to judge the work.                                                                                                            |
| Their test                                             | 1. Tap "View projects" on a phone or at 375px: it jumps to the projects without layout shifts or sideways scrolling. 2. Read "My part" without zooming; it separates Jishnu's work from teammates'. 3. Tap "Code": easy to hit, opens `IS117-group-business` with no 404.                                 |
| My decision (fix, investigate, later, decline) and why | Fix: use the classmate's test, keeping the "Code" label. Why: it checks phone problems my check missed.                                                                                                                                                                                                   |
| Change to this plan (issue and commit or PR)           | S2 check in section 5 now includes the classmate's phone steps. No issue. Commit: the one that first added this file; the change was made before that upload                                                                                                                                              |
| Retry result                                           | 2026-12-04: classmate reread the revised S2 check and confirmed it matches what he meant (jumping to projects with no sideways scrolling, "My part" readable and separate from the teammate's, "Code" link easy to tap with no 404). The phone test itself has not been run, since the site is not built. |

## Build A/B

**Status: Build A/B, 2026-12-07. Both layouts are built, checked and published on GitHub Pages. The group project is still in progress and is labeled that way on the site. A walkthrough report of both layouts came back on 2026-12-07 and is recorded below with my decisions. The retry is waiting until I make the changes in Improve Portfolio.**

Tool use for this build is covered by the single use note at the top of this file and is not repeated here.

### Live versions

- **Layout B, About first** (my planned choice, and the home page when this was recorded; see Improve): https://jishnumukh.github.io/portfolio/
- **Layout A, projects first:** https://jishnumukh.github.io/portfolio/layout-a/
- **Layout B, direct link:** https://jishnumukh.github.io/portfolio/layout-b/
- **Résumé (web draft):** https://jishnumukh.github.io/portfolio/resume/
- **Repository:** https://github.com/JishnuMukh/portfolio
- **Case-study sources:** T-shirt store https://github.com/JishnuMukh/IS117-brand-studio (Build record: [docs/research.md](https://github.com/JishnuMukh/IS117-brand-studio/blob/main/docs/research.md#build-ab)); group project https://github.com/JishnuMukh/IS117-group-business (Contributions table in [docs/research.md](https://github.com/JishnuMukh/IS117-group-business/blob/main/docs/research.md)).
- **My profiles:** GitHub https://github.com/JishnuMukh and LinkedIn https://www.linkedin.com/in/jishnumukh/ (both linked from the site).
- **Source:** [src/data/content.ts](src/data/content.ts) (all words and links), [src/components/Portfolio.tsx](src/components/Portfolio.tsx) (sections and the order of each layout), [src/app](src/app) (pages and styles), [tests/portfolio.spec.ts](tests/portfolio.spec.ts) (checks).
- **Commits:** 8c7aefd project setup, config and README; d242b24 app layout, home page and styles; c4d86fb Layout A page; fcaef72 Layout B page; cc98387 web résumé page; fdce2e7 shared sections; 1b25079 shared content; 5ea4e88 server and browser tests; 0f3c215 check and publish workflow; 1939dab email only under Contact; ee995f1, e001857, 433d3a0, 8397251 planned-workflow sentence in the header, taller tap targets and their test; 625157d .gitignore.

### What I built and what the tools did

- **My choices:** the target role and reader, the two layout orders, the technical-builder look, Next.js, what goes in each case study, what is labeled finished or planned, what stays private, and the decision to show my email only. I also decided to leave the phone number off the site and to publish a web résumé instead of the PDF.
- **Built in this repository:** a Next.js static site with four pages (Layout A, Layout B, the home page, the résumé), one set of shared content, and the browser checks.
- **My earlier work I reused:** the wording of my experience, projects and awards comes from my existing résumé. The T-shirt and group case studies summarize my own records in their repositories.
- **How tools helped:** see the single use note at the top of this file.

### Setup

1. Clone the repository and run `npm install`.
2. Run `npm run build`. It exports the site to `out/`.
3. Run `npm run serve` and open http://127.0.0.1:4173/portfolio/ (the site lives under `/portfolio/`, as on GitHub Pages).
4. Run `npm run check` to build and run the browser tests against both layouts.
5. Publishing: Settings, Pages, Source "GitHub Actions". The "Check and publish" workflow runs the checks and publishes `out/` on each push to `main`.

### What is the same and what differs

|                      | Layout A                                                                        | Layout B                                                                        |
| -------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Same in both         | Name, role, planned-workflow sentence, "View projects" link, every word and link | Same                                                                            |
| Order on the page    | Name, projects, about, résumé and profiles, source and contact                  | Name, about, résumé and profiles, projects, source and contact                  |
| Code                 | `/layout-a/` renders `Portfolio` with `layout="a"`                              | `/layout-b/` and `/` render `Portfolio` with `layout="b"`                       |

Both pages are built from the same component and the same content file, so only the section order differs. A test confirms the two case-study cards have identical text and links in both layouts.

### What changed from the Plan, and why

- **Next.js, as planned.** The site is a static export (`output: 'export'`) with `basePath: '/portfolio'`, the check set in the Plan. One reusable `CaseStudyCard` renders both projects, which is the reuse the Plan described as `ProjectCard`.
- **Two URLs for B.** `/` shows Layout B, my planned choice, and `/layout-b/` is the same page. Layout A is at `/layout-a/`. Each page has a switch link to the other layout.
- **The planned workflow sentence is in the page header** in both layouts, so story S1 (role and one thing I want to automate, readable without scrolling) holds on a phone.
- **Résumé is now a web page** at `/resume/`, not "Coming later". The old PDF in my other project folder includes a phone number, so I did not publish it. The web résumé has no phone number, and a PDF copy without it is still to do.
- **Contact:** email only (my choice). LinkedIn and GitHub stay under "Résumé and profiles".
- **Group project:** there is no group website yet, so the card shows the goal, my part from the Contributions table, a "Finished and planned" list, and links to the repository and record. I do not name my teammate on the site.
- **Not built yet:** the visit counter from section 9 (plan only), animations, a blog and a contact form (saved for later).
- **Not changed:** the user stories S1 to S4 and their checks.

### Check results: same checks in both layouts

Same checks run against `/layout-a/` and `/layout-b/`, taken from the Plan's stories S1 to S4 plus order, privacy, phone width, keyboard and accessibility. Run on 2026-12-07. GitHub Actions had an outage earlier that day, so I first ran the browser tests on my own computer against the same pages rendered from the same source (23 tests passing in Chrome, no accessibility scan). When Actions came back, the "Check and publish" run [#6](https://github.com/JishnuMukh/portfolio/actions/runs/47903781360) on commit 50121ee passed: the real Next.js build, all the browser tests and the automatic accessibility scan, then the publish job deployed the site.

| Check                                                                                                  | Layout A                  | Layout B                  |
| ------------------------------------------------------------------------------------------------------ | ------------------------- | ------------------------- |
| S1: name, role and the planned-workflow sentence are readable without scrolling at 1280x800 and 375x667 | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| S2: group card has "My part" apart from my teammate's; "Code" link goes to the group repository and is at least 40 px tall; "View projects" jumps to the projects | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| S3: T-shirt card shows who it was for, the task, the two options and my choice, what I checked with the $56 result, what feedback changed, finished and planned, and both live links and the code link | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| S4: résumé, GitHub and LinkedIn links are present with the right addresses, and the résumé page opens | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| Section order matches the layout                                                                       | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| No phone number and no private reflection on the page                                                  | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| 375 px wide: no sideways scrolling                                                                     | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| Keyboard: the skip link is first, it moves focus to the main content, and the layout switch is next    | Passed (local run, then CI #6) | Passed (local run, then CI #6) |
| Same case-study text and links in both layouts                                                         | Passed (one test compares both) |                           |
| Résumé page: no sideways scrolling at 375 px and no phone number                                       | Passed (local run, then CI #6) |                           |
| Automatic accessibility scan                                                                           | Passed (CI #6)            | Passed (CI #6)            |
| Next.js static build                                                                                   | Passed (CI #6)            | Passed (CI #6)            |
| Live page opens and the links work on GitHub Pages                                                     | Passed (2026-12-07)       | Passed (2026-12-07)       |

After publishing I opened all four live pages (`/`, `/layout-a/`, `/layout-b/`, `/resume/`) and checked their links. The T-shirt live versions A and B, both case-study records and the group repository open, and my GitHub and LinkedIn profiles are my real pages. The résumé page has no phone number.

### Walkthrough report and my decisions

| Field | Record |
| ----- | ------ |
| Reviewer and date | Report received 2026-12-07, pasted below as it came back. It covers `/portfolio/` (Layout B) and `/portfolio/layout-a/` (Layout A). |
| What they were asked | Without my help, find both projects, find my part of the group project, find my résumé, and open my GitHub and LinkedIn profiles and the code for each project. |
| What they found | T-shirt project (Projects, "Staple Cut T-shirt store", Code link to the T-shirt repository). Group project and my part (Projects, "Student tutoring booking", marked in progress, "My part" inside the card, Code link to the group repository). Résumé (Résumé and profiles, "Résumé (web draft)", which opened as a readable page). GitHub, LinkedIn and both Code links present in both layouts. Their browser could not open GitHub or LinkedIn, so they could not confirm those two pages load. I opened both myself (see Check results). |
| Where they hesitated | (1) Layout B: About and the "Planned, not built yet" callout come first, so "Résumé and profiles" starts about 868 px down and "Projects" about 1099 px down on a laptop, unless "View projects" is used. (2) Layout A: Projects show up at about 332 px, but "Résumé and profiles" is about 3106 px down, below both long cards and About, unless the top link is used. (3) In both layouts the Code and record links sit at the bottom of long cards, so on a phone you scroll past the whole write-up to reach them. (4) Both pages lead with the layout-switch banner and "Planned, no code yet.", which pulls attention from shipped work. |
| What they looked for and could not find | A downloadable PDF résumé (only the web page exists). Robotics Scouting Application and The Last 1% hackathon project, which are on the résumé but not shown as projects. |
| Which layout felt easier | Layout A, because projects come right below the header and the "Résumé and profiles" link in the top navigation keeps the résumé and profiles one click away. |

**My decisions**

| Point | Decision | Why |
| ----- | -------- | --- |
| Layout B pushes Projects below the fold | Fix later (Improve Portfolio): make Layout A the home page | This is the main finding. The reader I wrote the Plan for wants proof of work first, and my reason for B (role and plan first) is already covered by the one-line role and workflow sentence in the header of both layouts. |
| Layout A puts the résumé far down | Fix later (Improve Portfolio): add short Résumé, GitHub and LinkedIn links to the header | Moves the one thing A makes slow into the first screen, so A does not lose what B had. |
| Code and record links at the bottom of long cards | Fix later (Improve Portfolio): move each card's links above the write-up | Real phone problem and the same one my Plan's S2 check is about. I did not change it now because the checks and live pages recorded here describe this version. |
| Layout-switch banner and "Planned, no code yet." at the top | Investigate | The banner exists only so both layouts can be compared. Once I keep one layout, I will move the switch link to the footer. I keep "Planned, no code yet.", because the Plan says planned work must be labeled. |
| No PDF résumé | Later | My existing PDF has a phone number I do not publish, so I need a copy without it first. |
| Robotics Scouting Application and The Last 1% not shown as projects | Decline for now | This build is for the T-shirt and group case studies, and both projects are on the résumé. I will revisit it in Improve Portfolio if I have a public link to show for them. |

| Field | Record |
| ----- | ------ |
| Change to this plan (issue and commit or PR) | Not made yet. The changes above are planned for Improve Portfolio, and I will record the issue or commit there. |
| Retry result | Waiting. I will ask the same reviewer to repeat the walkthrough on the changed site. |

The full report as received:

> I tested both `https://jishnumukh.github.io/portfolio/` (Layout B) and `https://jishnumukh.github.io/portfolio/layout-a/` (Layout A).
>
> **What I found on both pages**
> 1. T-shirt project: Found under Projects, Staple Cut T-shirt store, with its Code link pointing to the T-shirt repository.
> 2. Group project and my part: Found under Projects, Student tutoring booking (marked "Status: In progress. There is no website yet."). "My part" is right inside the card (creating the repo and inviting the teammate, directing research on 3 reference sites and writing the first draft, checking them on 2026-12-03, reviewing issue #2, and opening issue #5), with its Code link pointing to the group repository.
> 3. Résumé: Found under Résumé and profiles, Résumé (web draft), which opened the résumé page cleanly as a readable HTML page (Education, Experience, Projects, Awards and honors).
> 4. GitHub, LinkedIn and Code links: All present on both pages. My browser session was blocked from navigating to external origins (github.com and linkedin.com), so I could only verify the portfolio pages and cannot confirm that the external GitHub and LinkedIn pages load cleanly.
>
> **Where I hesitated**
> - Scrolling to projects in Layout B: About and the "Planned, not built yet" AI agent callout sit at the top, pushing Résumé and profiles (y = 868px) and Projects (y = 1099px) below the fold on desktop unless you notice and click "View projects" in the top nav.
> - Scrolling to the résumé in Layout A: Projects show up right away (y = 332px), but Résumé and profiles gets pushed way down to y = 3106px below both long project cards and About. Without using the jump link in the top nav, it's a long scroll.
> - Finding Code links inside long cards: Both layouts put 6 to 8 text subsections inside each project card and place the action links only at the bottom, so on a phone-sized screen you have to scroll past the whole write-up to reach Code.
> - Top-of-page distraction: Both pages lead with a layout-switcher banner and "Planned, no code yet." right above the nav, which pulls attention away from shipped work.
>
> **What I couldn't find**
> - A downloadable PDF résumé: the résumé page is an HTML-only draft, with no PDF download option.
> - Stronger technical projects on the main page: the résumé lists Robotics Scouting Application and The Last 1% (hackathon), which are not shown in Projects (only the two IS117 projects are there, one with no site yet).
>
> **Which layout felt easier**
> Layout A (projects first) felt easier as a hiring lead. Putting Projects right below the header gives immediate proof of work without having to read through About and a "Planned, not built yet" section first, while the "Résumé and profiles" jump link in the top nav still keeps the résumé and profile links one click away.

### Which layout I would use

**Layout A (projects first).** In the Plan I chose B. Both layouts pass every check, so the function does not separate them. What separates them is what the reader meets first. In my local run the first project card starts about 475 px down on a laptop (1280x800) and 763 px on a phone (375x667) in Layout A, and about 1243 px and 1910 px in Layout B. The reviewer measured projects at 1099 px in B, and found A easier because the projects are the first thing they could judge. The cost of A is that the résumé and profiles sit far down the page (about 3106 px for the reviewer), so I will add short résumé, GitHub and LinkedIn links to the header in Improve Portfolio. B's advantage, role and plan first, is already in the header of both layouts as one sentence. When this was recorded the home page served Layout B. The Improve section below records the change that made Layout A the home page.

### Known limits

- The retry and the changes from the walkthrough are not done yet. The live pages are the version the checks and the report describe.
- The group project is in progress: there is no group website, only its repository and research record.
- The planned AI agent workflow is not built. It appears only as a labeled plan.
- The accessibility scan is automatic and does not replace a hand check with a keyboard and a screen reader. I have not yet tested on a real phone by hand.
- External links (GitHub, LinkedIn, the T-shirt site) were checked on 2026-12-07, not on every build, so one could break later.
- The résumé page is a draft and has no PDF copy yet.

## Improve

**Status: Improve, 2026-12-07. I will use Layout A (projects first), and it is now the home page. Three changes from the walkthrough are built, tested and published. The reviewer retried on 2026-12-07 and found everything without help. I made one more small fix from what they still hesitated on.**

Both live layouts, the repository, the setup and the earlier checks are in [Build A/B](#build-ab) above. This section adds only what changed since.

### Live versions

- **Home page, now Layout A (projects first):** https://jishnumukh.github.io/portfolio/
- **Layout A, direct link:** https://jishnumukh.github.io/portfolio/layout-a/
- **Layout B (About first), kept for comparison:** https://jishnumukh.github.io/portfolio/layout-b/
- **Résumé (web draft):** https://jishnumukh.github.io/portfolio/resume/
- **Repository:** https://github.com/JishnuMukh/portfolio
- **Group project case study** (still the same link, labeled in progress): https://github.com/JishnuMukh/IS117-group-business

### Layout I will use

**Layout A.** The reviewer found it easier, and both layouts pass every check, so the deciding fact is what a reader meets first: in A the first project starts about 530 px down on a laptop and 809 px on a phone, and in B about 1297 px and 1957 px (my local run, 2026-12-07). The weak spot of A was the résumé, far down the page. The header links below fix that, so A no longer loses what B had. The Plan chose B to put my role and plan first, and both layouts already show that as one sentence in the header.

### What the reviewer saw

The reviewer's report and my decisions are in [Walkthrough report and my decisions](#walkthrough-report-and-my-decisions). In short: they found both case studies, my part, the résumé and the profiles in both layouts, and hesitated at four things. There is no GitHub issue for this feedback: it reached me as a message that I pasted into the record, so the commits below do not link an issue number.

### What I changed

1. **Résumé, GitHub and LinkedIn links in the header (both layouts).** Fixes "the résumé is about 3106 px down in Layout A". They sit under the planned-workflow sentence, so they are in the first screen on a laptop and a phone.
2. **Each case-study card shows its links first (both layouts).** Fixes "Code is at the bottom of a long card". The Code and record links now come right after the status line, before the write-up.
3. **Layout A is the home page.** Fixes "Layout B pushes Projects below the fold". Layout B stays at `/layout-b/` and each page links to the other.
4. **Each card's links sit in a row (added after the retry).** The reviewer's last hesitation was that the T-shirt card's Code and record links sat just below the first screen on a laptop. The links were a column of four lines, so they now wrap in a row of two lines.
5. **The T-shirt card now matches its record.** I checked the cards against my records and found the T-shirt card still said the classmate retry and my final choice were waiting. It now says the classmate retried the first fixes, my final choice is Version B, and the retry of the Remove one button is waiting.

Commits: d601ceb "Add quick links to the header and move card links above the write-up", 5f3596f "Make Layout A the home page and style the header links", 4009af5 "Update the T-shirt card with the retry, final choice and Remove one button", f2274b9 "Test the header quick links, card link order and Layout A home page", then after the retry "Lay each card's links out in a row so they fit on screen" and "Test that each card's links fit in two rows on a laptop".

### What I left alone

- **Layout-switch banner and "Planned, no code yet."**: still investigating. The banner exists so both layouts can be compared. When the reviewer has retried and I no longer need the comparison, I will move the switch link to the footer. I keep the "planned" label, because the Plan says planned work must be labeled.
- **PDF résumé**: later. My existing PDF has a phone number I do not publish.
- **Robotics Scouting Application and The Last 1% as projects**: declined for now, as recorded in the decisions above.

### Checks after the changes

Same checks in both layouts, run 2026-12-07. The "Check and publish" workflow run for commit f2274b9 [passed](https://github.com/JishnuMukh/portfolio/actions): the Next.js build, 27 browser tests and the accessibility scan, then it published. I also opened the live pages.

| Check | Layout A | Layout B |
| ----- | -------- | -------- |
| Résumé, GitHub and LinkedIn links are in the first screen at 1280x800 and 375x667, point to the right addresses, and there is no sideways scrolling | Passed (CI) | Passed (CI) |
| Each card's links come before its write-up | Passed (CI) | Passed (CI) |
| The home page is Layout A and the switch links work | Passed (CI) | |
| Earlier checks: S1 to S4, section order, privacy, phone width, keyboard, same case-study text, résumé page, accessibility scan | Passed (CI) | Passed (CI) |
| Live pages: home page shows Layout A, header links at the top of the page, Code links above the write-up, résumé page opens | Passed (live) | Passed (live) |

On the live home page the header links start 254 px from the top, and the "Résumé and profiles" section is still far down (about 3293 px), which is why the header links matter. Dates and claims: the group card still says "In progress" and shows no website, my part matches the group repository's Contributions table, and the T-shirt card now matches its record. External links open: both repositories and both records (checked 2026-12-07), and my GitHub and LinkedIn profiles are my real pages. My career reflection stays in Canvas and is not on the site. I have not yet tested by hand on a real phone.

### Retry

| Field | Record |
| ----- | ------ |
| Request sent | 2026-12-07, to the same reviewer as before, asking them to repeat the walkthrough on the live home page without help |
| Reviewer and date | Report received 2026-12-07, pasted below as it came back |
| Retry result | **They found everything without help.** Target role: AI automation internship, stated in the header. Both case studies: under Projects, since the home page is now Layout A. What I built in the group project: under "My part" in the tutoring card, separate from my teammate's part. Résumé: through the new header link and through Résumé and profiles. GitHub and LinkedIn: in the header and in Résumé and profiles. All three repositories: under Source and contact. Their browser could not open GitHub or LinkedIn, so they checked those two only as links. I opened both myself (see Check results). |
| Was it easier? | Yes, noticeably. The reviewer named three reasons: Layout A puts the work near the top, the header links remove the long scroll to the résumé, and the card links under the status line mean they do not have to read the whole case study first. |
| Where they still hesitated | (1) The T-shirt card is tall, so on a 1280x800 screen at the top of the page Live Version A and B were visible but Code and Build record were just below the bottom edge. (2) No downloadable PDF résumé. (3) My AI and Python projects (the Robotics Scouting Application and The Last 1%) are only on the résumé, while the header targets an AI automation internship and the Projects section shows two course web projects. |

**My decisions on those**

| Point | Decision | Why |
| ----- | -------- | --- |
| Links just below the first screen on the T-shirt card | Fix (done) | Small CSS change: the card's links wrap in a row, so they take two lines instead of four. In my local run the links start about 709 px down and end about 811 px down on a 1280x800 screen, so most of them are now in the first screen. A test checks that each card's links fit in two rows. I have not asked the reviewer to look at this change. |
| No PDF résumé | Later | My existing PDF has a phone number I do not publish. I need a copy without it first. |
| AI and Python projects only on the résumé | Later (Final Product) | This is the strongest point left, and the reviewer raised it for the second time. I only want to list a project if I can link to code or a write-up a reader can open, so I will check what I can publish and add a short "More projects" list. I did not add it now because a project with no link would be a claim a reader cannot check. |

The reviewer's full report is not repeated here. It is quoted above, and every item in it is the same address or label that the site shows.

| Check after the row layout | Layout A | Layout B |
| -------------------------- | -------- | -------- |
| Each card's links take at most two rows at 1280x800 | Passed (local run and CI) | Passed (local run and CI) |
| Earlier checks, including the accessibility scan | Passed (CI) | Passed (CI) |

## Later change: phone check

Added on 2026-12-10. This is a new section; the sections above are unchanged, including the lines that say I had not yet tested by hand on a real phone.

I tried the portfolio by hand on an iPhone in Safari, about four days before 2026-12-10, together with the T-shirt store and the tutoring booking site. Nothing broke. This is my own report of a hand check, not an automated test result. The site has changed since then (the group card status, the review issue links and the portfolio card), and I have not rechecked those newest changes on the phone. I have not recorded a keyboard-only or screen reader hand check.

## Later change: new design on the home page

Added on 2026-12-22. This is a new section; the sections above are unchanged and describe the site as it was then.

I moved the portfolio I had been building separately on my computer into this repository, and it is now the home page.

| What | Before | Now |
| ---- | ------ | --- |
| Home page | Layout A | The new design. It keeps Layout A's order: work first, then About |
| Layout A and Layout B | Live at `/layout-a/` and `/layout-b/` | Same links and same design, with a link to the home page added |
| Course articles | Cards on both layouts | Also on the home page at the same links: `#tshirt`, `#group` and `#portfolio`. All three pages read the same text from `src/data/content.ts` |
| Other projects | Only listed on the résumé | Case studies for the Robotics Scouting Application, Pathwise and the Hand Gesture Controller |
| Résumé | Web page only | Web page in the new design, plus a PDF with the phone number removed |

The other project case studies and the PDF answer the two points the reviewer raised twice (see [Retry](#retry)).

**Wording I corrected:** the T-shirt article described the store before its redesign on 2026-12-12 and 2026-12-13. It now says that the store's home page leads into Version B, that Version A is at `tee.html`, and which checks were done on which design.

**Different from the Plan:** the new design uses a condensed display font and an animated background instead of the monospace "technical builder" look. The planned triage workflow is in the About section instead of the header. The target role is still on the first screen.

**Checks:** the "Check and publish" workflow builds the site and runs the browser tests on the home page and on both layouts before it publishes. The new tests cover the three article links on a laptop and a phone, the first screen, sideways scrolling, the phone menu, the keyboard skip link, local links and files, phone numbers on the pages, and an automatic accessibility scan. They found four problems in the new design, which are fixed: list markup, a logo label that did not match its text, a 4 px sideways scroll at 1280 px, and "T-shirt" breaking across two lines (seen in a screenshot).

**Still open:** the new design has not been checked by hand on a real phone, with a screen reader or with a keyboard only, and no classmate has reviewed it yet.
