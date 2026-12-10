/**
 * All site content lives here, so Layout A and Layout B always show the same
 * words. Only the order of the sections changes between the two layouts.
 */

export const site = {
  name: "Jishnu Mukherjee",
  role: "First-year Enterprise AI student at NJIT, looking for an AI automation internship",
  workflow:
    "I'm planning an AI agent that triages customer requests, checks business records, proposes a fix for human approval, and is tested for accuracy. Planned, no code yet.",
  location: "Newark, NJ",
  email: "jishnu.mukherjee164@gmail.com",
  github: "https://github.com/JishnuMukh",
  linkedin: "https://www.linkedin.com/in/jishnumukh/",
  repos: {
    portfolio: "https://github.com/JishnuMukh/portfolio",
    tshirt: "https://github.com/JishnuMukh/IS117-brand-studio",
    group: "https://github.com/JishnuMukh/IS117-group-business",
  },
};

export const about = {
  paragraphs: [
    "I study Enterprise AI at the New Jersey Institute of Technology. I am interested in how data and AI help people make better decisions, faster.",
    "Before NJIT, I was Vice President of FRC Team 75 RoboRaiders. There I built a data-driven picklist process that cut match-strategy turnaround from 45 minutes to under 2.5 minutes. The full list is on my résumé.",
    "I want an AI automation internship where I can learn from experienced people while building tools that a team actually uses.",
  ],
  interests: ["Enterprise AI", "Data analytics", "Machine learning", "Robotics", "STEM outreach"],
  planned: {
    label: "Planned, not built yet",
    text: "A workflow I want to build: an agent that triages customer requests, checks business records, proposes a fix for a person to approve, and is tested for accuracy. It is in the planning stage and there is no code yet.",
  },
};

export type Fact = { label: string; lines: string[] };
export type CardLink = { label: string; href: string; hint: string };
export type CaseStudy = {
  id: string;
  title: string;
  kind: string;
  status: string;
  facts: Fact[];
  links: CardLink[];
  issues?: CardLink[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "tshirt",
    title: "Staple Cut T-shirt store",
    kind: "Course project (IS117), individual",
    status:
      "Finished and published: both versions are live and the demo checkout works. A classmate retried my first fixes. My teammate reports on a GitHub issue that he retried my newest fix, removing one shirt from the bag, and that it worked. I did not watch that retry, and the classmate's retry of it is still waiting.",
    facts: [
      {
        label: "Who it was for",
        lines: [
          "People who wear a plain tee on frequent casual days. Staple Cut is a labeled concept store, not a real shop.",
        ],
      },
      {
        label: "Task",
        lines: [
          "Choose a size, add shirts to a demo bag, place a demo order, and find the same order again after reloading.",
        ],
      },
      {
        label: "Two options and my choice",
        lines: [
          "Version A opens with everyday situations the shopper already lives. Version B opens with the price, the sizes and a free checklist.",
          "A classmate found B easier in both rounds because the price and sizes come first. My final choice is Version B. The store's home page still shows Version A for now.",
        ],
      },
      {
        label: "What I built",
        lines: [
          "The two store pages, the shared demo bag, the demo order saved in the browser, and the order history. The code and its commits are in the repository. Tool use is noted once in the repository record.",
        ],
      },
      {
        label: "What I checked",
        lines: [
          "Same task in both versions: choose M, add two, place the order, reload, and find the same reference and the $56 total. A quantity of 0, 11 or nothing is refused, and removing one shirt keeps the bag, the total and the saved order matching. An automated accessibility scan and a 375 px width check passed in both.",
        ],
      },
      {
        label: "What peer feedback changed",
        lines: [
          "A classmate had to guess how to add two shirts, so both versions now have a quantity box (1 to 10) and an added message next to the button. On the retry they said it was much clearer but could not change the bag, so each line in the bag now has a Remove one button.",
          "My teammate opened three review issues on the store on 2026-12-09, and I changed all three in both versions: the size note now says there are no real measurements, the order section says only the latest order is kept, and clearing a saved order asks for confirmation first. My tests cover each change. He has not retried them yet.",
        ],
      },
      {
        label: "Finished and planned",
        lines: [
          "Finished: both versions, the demo checkout, the order history and the automated checks.",
          "Planned: the classmate retry of the Remove one button and of the three changes above, making Version B the home page, hand checks on a phone and with the keyboard only, and a fit guide.",
        ],
      },
    ],
    links: [
      { label: "Live Version A", href: "https://jishnumukh.github.io/IS117-brand-studio/", hint: "everyday life first" },
      {
        label: "Live Version B",
        href: "https://jishnumukh.github.io/IS117-brand-studio/version-b.html",
        hint: "facts first",
      },
      { label: "Code", href: "https://github.com/JishnuMukh/IS117-brand-studio", hint: "T-shirt repository" },
      {
        label: "Build record",
        href: "https://github.com/JishnuMukh/IS117-brand-studio/blob/main/docs/research.md#build-ab",
        hint: "checks and classmate feedback",
      },
    ],
    issues: [
      {
        label: "T-shirt issue #4",
        href: "https://github.com/JishnuMukh/IS117-brand-studio/issues/4",
        hint: "size note: no real measurements",
      },
      {
        label: "T-shirt issue #5",
        href: "https://github.com/JishnuMukh/IS117-brand-studio/issues/5",
        hint: "only the latest order is kept",
      },
      {
        label: "T-shirt issue #6",
        href: "https://github.com/JishnuMukh/IS117-brand-studio/issues/6",
        hint: "confirm before clearing an order",
      },
    ],
  },
  {
    id: "group",
    title: "Student tutoring booking",
    kind: "Course project (IS117), two-person team",
    status:
      "Both versions are live and an outside classmate tried both. Some checks are still open, listed under Finished and planned.",
    facts: [
      {
        label: "Goal",
        lines: [
          "Help a student book one tutoring session without guessing the price or the open times first. The team chose to show tutors, open times and the session price together (agreed 2026-12-03).",
        ],
      },
      {
        label: "Task",
        lines: [
          "Choose a tutor, a subject and a time, confirm a demo booking, and find the booking again after reloading. It is a classroom demo with fictional tutors and prices; nothing is charged or sent.",
        ],
      },
      {
        label: "Two options and our choice",
        lines: [
          "Version A shows tutors, open times and the price first. Version B asks for a subject first and then matches a tutor.",
          "An outside classmate tried both on 2026-12-08 and chose A, then chose A again on the retry. We are launching Version A.",
        ],
      },
      {
        label: "My part",
        lines: [
          "I created the repository and directed the research on three reference sites. I built both versions, the shared booking rules and the automated tests, and wrote the Plan, Build A/B and Improve records.",
          "On 2026-12-03 I reviewed my teammate's request about one reference (issue #2) and opened issue #5 asking for a review of another. On 2026-12-09 I posted the team response on issue #2.",
        ],
      },
      {
        label: "My teammate's part",
        lines: [
          "Listed separately in the group record. My teammate's records report source checks, keyboard and phone checks of both versions and a guided look at two booking rules. I have not repeated those checks, so they are unverified here.",
        ],
      },
      {
        label: "What I checked",
        lines: [
          "Automated rule and browser tests, including an accessibility scan, run on every push and passed on the latest run. The outside classmate's try of both versions is recorded in the group record.",
        ],
      },
      {
        label: "What peer feedback changed",
        lines: [
          "The outside classmate asked for a subject choice in Version A, so A now has a subject filter. Both versions now show a Your choice line and a 50-minute session note, and a stale Cancelled message in B is cleared. On the retry they confirmed the fixes.",
          "Peer review issue #2 stays open until my teammate reports his retry there. That retry is pending; he was asked on 2026-12-09. Issue #5 is closed. The outside classmate's reply is recorded in the group record, not as a GitHub issue.",
        ],
      },
      {
        label: "Finished and planned",
        lines: [
          "Finished: both versions live, the booking saved in the browser, the classmate's try and retry, and the subject filter.",
          "Not done yet: my own check on a real phone, an independent code review by my teammate, and my teammate's retry on issue #2, which is pending.",
        ],
      },
    ],
    links: [
      {
        label: "Live Version A",
        href: "https://jishnumukh.github.io/IS117-group-business/",
        hint: "tutors, times and price first",
      },
      {
        label: "Live Version B",
        href: "https://jishnumukh.github.io/IS117-group-business/version-b.html",
        hint: "subject first",
      },
      { label: "Code", href: "https://github.com/JishnuMukh/IS117-group-business", hint: "group repository" },
      {
        label: "Group record",
        href: "https://github.com/JishnuMukh/IS117-group-business/blob/main/docs/research.md",
        hint: "plan, build and improve",
      },
    ],
    issues: [
      {
        label: "Group issue #2",
        href: "https://github.com/JishnuMukh/IS117-group-business/issues/2",
        hint: "my teammate's source check; his retry is pending",
      },
      {
        label: "Group issue #5",
        href: "https://github.com/JishnuMukh/IS117-group-business/issues/5",
        hint: "my check of a source, closed",
      },
    ],
  },
];

export const resume = {
  updated: "Draft, December 2026",
  education: [
    {
      org: "New Jersey Institute of Technology (NJIT)",
      place: "Newark, NJ",
      lines: ["Bachelor of Science in Enterprise AI, expected May 2030"],
    },
    { org: "Hillsborough High School", place: "Hillsborough, NJ", lines: ["Graduated June 2026"] },
  ],
  experience: [
    {
      org: "FRC Team 75 RoboRaiders",
      place: "Hillsborough, NJ",
      role: "Vice President",
      dates: "2025 to 2026",
      lines: [
        "Built a data-driven picklist process for alliance selection that cut match-strategy turnaround from 45 minutes to under 2.5 minutes, contributing to the Montgomery District Event Championship.",
        "Co-organized STEM workshops and led robot demonstrations at community outreach events, reaching hundreds of local students and logging 250+ service hours.",
      ],
    },
    {
      org: "FRC Team 75 RoboRaiders",
      place: "Hillsborough, NJ",
      role: "Strategy Manager",
      dates: "2023 to 2024",
      lines: [
        "Shaped competition strategy through scouting, match preparation, team coordination and strategic decision-making.",
        "Mentored students and led robot demonstrations at STEM outreach and community events, logging 250+ service hours.",
      ],
    },
    {
      org: "FTC Team 22126 RoboRaiders",
      place: "Hillsborough, NJ",
      role: "Strategy Manager",
      dates: "2022 to 2024",
      lines: ["Led strategy and scouting across three seasons, coordinating competition preparation and team activities."],
    },
    {
      org: "NJIT Career Fair",
      place: "Newark, NJ",
      role: "Volunteer",
      dates: "",
      lines: ["Handled event operations and attendee support for the NJIT Career Fair."],
    },
  ],
  projects: [
    {
      title: "Robotics Scouting Application",
      tech: "JavaScript, Expo, Python, pandas, TensorFlow, Google Sheets",
      lines: [
        "Designed the interface and built the JavaScript front end, Expo app and Python backend pipeline for a mobile scouting app processing 600+ real-time match data points per competition.",
        "Built Python data-cleaning and pipeline-debugging scripts that cut data-entry errors from 25% to under 2% across about 600 match entries per event.",
        "Coordinated scouting-data collection across about 100 team members and trained a model on the data with pandas and TensorFlow.",
        "Analyzed robot-capability data to drive match planning, performance comparisons and alliance-selection decisions.",
      ],
    },
    {
      title: "The Last 1% (hackathon)",
      tech: "Python",
      lines: [
        "Built core feature logic and fixed UI bugs for a team-built web game.",
        "Co-designed a smartphone-survival game in which app usage, notifications, time and player choices drive battery state and game outcomes.",
      ],
    },
  ],
  awards: [
    {
      year: "2025",
      text: "FRC Team 75: FIRST Championship Curie Division Gracious Professionalism Award; Seneca District FIRST Impact Award; Montgomery District Event Winner and Autonomous Award; Team Sustainability Award.",
    },
    { year: "2024", text: "FRC Team 75: Mt. Olive District Engineering Inspiration Award." },
    {
      year: "2023",
      text: "FRC Team 75: Montgomery District Impact Award; Mt. Olive District Engineering Inspiration Award.",
    },
  ],
};
