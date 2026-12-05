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
