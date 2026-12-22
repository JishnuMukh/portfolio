/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT FOR THE HOME PAGE AND ITS CASE STUDIES.
 *  The three IS117 articles are in content.ts.
 *  Every fact comes from the résumé (public/resume.pdf) or the
 *  project's public repo at github.com/JishnuMukh.
 *  Don't add jobs, numbers, awards, results or links that aren't there.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Jishnu Mukherjee",
  firstName: "Jishnu",
  lastName: "Mukherjee",
  role: "Enterprise AI student · NJIT",
  seeking: "Looking for an AI automation internship",
  headline: "I turn messy data into smarter decisions.",
  intro:
    "Enterprise AI student at the New Jersey Institute of Technology and former Vice President of FRC Team 75 RoboRaiders. I build data tools, from a mobile scouting app to Python data pipelines, that help teams make better calls.",
  location: "Newark, NJ",
  email: "jishnu.mukherjee164@gmail.com",
  resumeUrl: "/resume.pdf",
};

export const socials = {
  github: "https://github.com/JishnuMukh",
  linkedin: "https://www.linkedin.com/in/jishnumukh/",
};

export const about = {
  lead: "I'm a first-year Enterprise AI student at NJIT, interested in how data and AI help people make better decisions, faster.",
  body: "Most of what I know about that came from robotics. Across seasons with FRC Team 75 and FTC Team 22126 RoboRaiders, I went from scouting and strategy to serving as Vice President. Along the way I designed and built a mobile scouting app and its Python data pipeline, and built a data-driven picklist process for alliance selection.",
  interests: ["Enterprise AI", "Data analytics", "Machine learning", "Robotics", "STEM outreach"],
};

/** Illustrative only — describes an approach, not a literal pipeline or a specific project. */
export const signalSteps = [
  {
    key: "collect",
    title: "Collect",
    text: "Start with everything. Real-world data arrives noisy, incomplete, and from many hands at once.",
  },
  {
    key: "clean",
    title: "Clean",
    text: "Find the structure. Check, correct, and line up every entry until the data can be trusted.",
  },
  {
    key: "model",
    title: "Model",
    text: "Look for patterns. Group what belongs together and let the model surface what's easy to miss.",
  },
  {
    key: "decide",
    title: "Decide",
    text: "Turn it into a call. One clear answer, delivered while it still matters.",
  },
];

export type Stat = { value: string; label: string };

export type ProjectLink = { label: string; href: string };

export type Shot = { src: string; width: number; height: number; alt: string; caption: string };

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  tech: string[];
  role: string;
  links?: ProjectLink[];
  problem: string;
  contributions: string[];
  build: string[];
  results: Stat[];
  /** "board" is the illustrative data-cleaning demo; "shots" are real images in public/work. */
  preview: { kind: "board" } | { kind: "shots"; shots: Shot[] };
};

export const projects: CaseStudy[] = [
  {
    slug: "robotics-scouting-app",
    index: "01",
    title: "Robotics Scouting Application",
    tagline: "A mobile scouting app and Python data pipeline for FRC Team 75 RoboRaiders.",
    tech: ["JavaScript", "Expo", "Python", "pandas", "TensorFlow", "Google Sheets"],
    role: "Designer and developer: interface, JavaScript front end, Expo app, and Python backend pipeline.",
    problem:
      "A robotics team needs reliable match data to plan matches, compare robot performance, and choose alliance partners. That data is collected live, by many people, during fast-moving competitions, so entry errors creep in.",
    contributions: [
      "Designed the interface and built the JavaScript front end, Expo app, and Python backend pipeline.",
      "Built Python data-cleaning and pipeline-debugging scripts.",
      "Coordinated scouting-data collection across about 100 team members.",
      "Trained a model on the data with pandas and TensorFlow.",
    ],
    build: [
      "A mobile app built with Expo and a JavaScript front end, processing real-time match data during competitions.",
      "A Python backend pipeline, plus data-cleaning and pipeline-debugging scripts.",
      "A model trained on the scouting data with pandas and TensorFlow.",
      "Robot-capability data analyzed to drive match planning, performance comparisons, and alliance-selection decisions.",
    ],
    results: [
      { value: "600+", label: "real-time match data points processed per competition" },
      { value: "25% → <2%", label: "data-entry errors, cut by the data-cleaning and pipeline-debugging scripts" },
      { value: "~600", label: "match entries per event" },
      { value: "~100", label: "team members coordinated for data collection" },
    ],
    preview: { kind: "board" },
  },
  {
    slug: "pathwise",
    index: "02",
    title: "Pathwise",
    tagline: "A live web app that helps people work out what might be going on, what care could cost, and where to go.",
    tech: ["JavaScript", "Python", "OpenStreetMap", "Playwright", "GitHub Actions"],
    role: "Solo project: design, symptom logic, cost estimator, care finder, tests, and deployment.",
    links: [
      { label: "Live site", href: "https://jishnumukh.github.io/pathwise/" },
      { label: "Code", href: "https://github.com/JishnuMukh/pathwise" },
    ],
    problem:
      "When something hurts, people have three questions at once: what could it be, how serious is it, and what will it cost? Pathwise answers them in one place, and has to be careful about it: an emergency can't be buried in a list, and a common symptom shouldn't cause a scare.",
    contributions: [
      "Built the symptom check: tap an anatomical figure or search, and likely causes are ranked by how well the symptoms fit.",
      "Wrote the warning-sign rules that send emergencies to 911 or an ER and keep that alert visible on every page.",
      "Built the cost estimator for self-pay and insurance, with published sources for the price ranges.",
      "Built the care finder on OpenStreetMap data, labeling hospitals that don't have an ER.",
    ],
    build: [
      "A static site in plain JavaScript, with a small Python script that generates the four pages from shared parts.",
      "Rule-based ranking instead of a model, so every result can be explained. Combined warning signs move their matching causes to the top, and one common symptom alone never suggests an emergency.",
      "Nearby listings from two OpenStreetMap services, Nominatim and Overpass, with saved data standing in for both during tests.",
      "GitHub Actions lints and tests every push. A second workflow opens the live site after each deploy and checks every page.",
    ],
    results: [
      { value: "60+", label: "automated tests on every push, covering features, layout, and accessibility" },
      { value: "Live", label: "on GitHub Pages, with every page rechecked after each deploy" },
    ],
    preview: {
      kind: "shots",
      shots: [
        {
          src: "/work/pathwise-causes.jpg",
          width: 1280,
          height: 800,
          alt: "Pathwise ranking likely causes for a sore throat, fever, and swollen neck glands, with strep throat first and urgent care suggested",
          caption: "Screenshot: likely causes, ranked by fit",
        },
        {
          src: "/work/pathwise-symptoms.jpg",
          width: 1280,
          height: 800,
          alt: "Pathwise symptom check with the head and neck selected on an anatomical figure and three symptoms added",
          caption: "Screenshot: choosing symptoms on the figure",
        },
      ],
    },
  },
  {
    slug: "hand-gesture-controller",
    index: "03",
    title: "Hand Gesture Controller",
    tagline: "A computer-vision tool that controls a Mac's volume, mute, and music from hand gestures in front of the webcam.",
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "CoreAudio", "pytest"],
    role: "Solo project: gesture recognition, volume smoothing, macOS integration, and tests.",
    links: [{ label: "Code", href: "https://github.com/JishnuMukh/hand-gesture-controller" }],
    problem:
      "Hand tracking is noisy. Points jitter, tracking drops for a few frames, and a hand turning over can look like a different gesture. A controller is only useful if the volume never jumps and nothing fires by accident.",
    contributions: [
      "Wrote the gesture classifier on top of MediaPipe's hand landmarks, including telling the palm from the back of the hand.",
      "Built the hold, cooldown, and flicker rules that stop accidental triggers.",
      "Built relative volume control with jitter filtering and a limit on how fast the level can change.",
      "Wrote tests that use modeled synthetic hands, so they run without a camera.",
    ],
    build: [
      "MediaPipe finds 21 points on the hand. The classifier compares ratios between them instead of pixel positions, so distance from the camera and hand rotation don't change the result.",
      "A One-Euro filter smooths heavily when the hand is still and lightly when it moves. On release, the volume returns to its level from 0.1 seconds earlier, so letting go doesn't change it.",
      "The first option for setting volume, osascript, takes about 200 ms per call, which is too slow to follow a hand. The app calls CoreAudio directly and keeps osascript as the fallback.",
      "System calls run on a worker thread, so the video never stalls.",
    ],
    results: [
      { value: "42", label: "unit tests passing, with no webcam needed" },
      { value: "200 → 5 ms", label: "approximate time per volume change, by calling CoreAudio instead of osascript" },
    ],
    preview: {
      kind: "shots",
      shots: [
        {
          src: "/work/gesture-hud.jpg",
          width: 1280,
          height: 688,
          alt: "The controller's on-screen display tracking a pinch gesture and setting the volume to 74 percent",
          caption: "The app's display, rendered with a synthetic test hand",
        },
      ],
    },
  },
];

/** Smaller projects, listed in one line each under the case studies. */
export const moreWork: { title: string; text: string; links: ProjectLink[] }[] = [
  {
    title: "Mastery Studio",
    text: "An exam practice app for any subject: import a deck, practice, and see your weakest topics. TypeScript.",
    links: [
      { label: "Live site", href: "https://jishnumukh.github.io/mastery-studio/" },
      { label: "Code", href: "https://github.com/JishnuMukh/mastery-studio" },
    ],
  },
  {
    title: "The Last 1%",
    text: "A hackathon web game about surviving on a dying phone battery, built with a team.",
    links: [],
  },
];

export type RecordEntry = {
  period: string;
  role: string;
  org: string;
  location: string;
  points: string[];
  stats?: Stat[];
  kind: "work" | "education";
};

export const record: RecordEntry[] = [
  {
    period: "2025 — 2026",
    role: "Vice President",
    org: "FRC Team 75 RoboRaiders",
    location: "Hillsborough, NJ",
    points: [
      "Built a data-driven picklist process for alliance selection, contributing to the Montgomery District Event Championship.",
      "Co-organized STEM workshops and led robot demonstrations at community outreach events, reaching hundreds of local students.",
    ],
    stats: [
      { value: "45 min → <2.5 min", label: "match-strategy turnaround" },
      { value: "250+", label: "service hours" },
    ],
    kind: "work",
  },
  {
    period: "2023 — 2024",
    role: "Strategy Manager",
    org: "FRC Team 75 RoboRaiders",
    location: "Hillsborough, NJ",
    points: [
      "Shaped competition strategy through scouting, match preparation, team coordination, and strategic decision-making.",
      "Mentored students and led robot demonstrations at STEM outreach and community events.",
    ],
    stats: [{ value: "250+", label: "service hours" }],
    kind: "work",
  },
  {
    period: "2022 — 2024",
    role: "Strategy Manager",
    org: "FTC Team 22126 RoboRaiders",
    location: "Hillsborough, NJ",
    points: ["Led strategy and scouting across three seasons, coordinating competition preparation and team activities."],
    kind: "work",
  },
  {
    period: "",
    role: "Volunteer",
    org: "NJIT Career Fair",
    location: "Newark, NJ",
    points: ["Handled event operations and attendee support for the NJIT Career Fair."],
    kind: "work",
  },
];

export const education: RecordEntry[] = [
  {
    period: "Expected May 2030",
    role: "Bachelor of Science in Enterprise AI",
    org: "New Jersey Institute of Technology (NJIT)",
    location: "Newark, NJ",
    points: [],
    kind: "education",
  },
  {
    period: "Graduated June 2026",
    role: "High school diploma",
    org: "Hillsborough High School",
    location: "Hillsborough, NJ",
    points: [],
    kind: "education",
  },
];

export const awards: { year: string; team: string; items: string[] }[] = [
  {
    year: "2025",
    team: "FRC Team 75",
    items: [
      "FIRST Championship Curie Division Gracious Professionalism Award",
      "Seneca District FIRST Impact Award",
      "Montgomery District Event Winner",
      "Montgomery District Autonomous Award",
      "Team Sustainability Award",
    ],
  },
  { year: "2024", team: "FRC Team 75", items: ["Mt. Olive District Engineering Inspiration Award"] },
  {
    year: "2023",
    team: "FRC Team 75",
    items: ["Montgomery District Impact Award", "Mt. Olive District Engineering Inspiration Award"],
  },
];

export const toolkit: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
  { group: "Data and ML", items: ["pandas", "TensorFlow", "OpenCV", "MediaPipe", "Data cleaning", "Data pipelines", "Google Sheets"] },
  { group: "App development", items: ["Expo", "Mobile apps", "Front-end development", "UI design", "Playwright", "pytest", "GitHub Actions"] },
  { group: "AI tools", items: ["Anthropic Claude", "ChatGPT", "Prompt engineering", "AI-assisted prototyping"] },
  { group: "Strategy and analytics", items: ["Scouting systems", "Match strategy", "Performance analysis", "Decision-making"] },
  { group: "Leadership", items: ["Team leadership", "Mentoring", "STEM outreach", "Event operations"] },
];

export const targetRoles = [
  "AI / Machine Learning Intern",
  "Data Analyst Intern",
  "AI Automation Intern",
  "Software Engineering Intern",
  "IT / Technology Analyst Intern",
  "Business Intelligence Intern",
  "Junior AI Implementation",
  "Technical Support",
];

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "IS117" },
  { href: "/#signal", label: "Signal" },
  { href: "/#record", label: "Record" },
  { href: "/#contact", label: "Contact" },
];
