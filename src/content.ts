/**
 * All of the site's text lives here, so editing the portfolio never means touching layout code.
 * Anything wrapped in draft() is a placeholder: it gets a dashed outline while running
 * `npm run dev`, so it's easy to spot what still needs your own words.
 */

export type Draft = { draft: true; text: string };
export const draft = (text: string): Draft => ({ draft: true, text });
export type Text = string | Draft;

export const profile = {
  name: "Jared Rodriguez",
  role: "Software Developer",
  tagline: "Computer science graduate who likes building things end to end: from the database and the API to the pixels and the game feel.",
  location: "Utah, USA",
  contactNote: "I'm looking for junior and entry-level software developer roles. The best way to reach me:",
  links: {
    github: "https://github.com/jarod4li",
    // Fill these in to show them; empty strings are hidden.
    linkedin: "https://www.linkedin.com/in/jared-rodriguez-8690a334b/",
    email: "",
    resume: "",
  },
};

export const about: Text[] = [
  "I'm a computer science graduate who learns best by shipping. My coursework at BYU covered software design and client/server systems, and I keep going after the assignment is done: moving a project to new infrastructure, hunting down the bugs the tests missed, or writing the docs I'd want to read.",
  "Lately I've been working with serverless and edge platforms (AWS Lambda, Cloudflare Workers) and with Unity for games. I care about clean architecture, real tests, and software that's pleasant to use.",
];

export type Project = {
  id: "snip" | "tweeter" | "chess" | "game";
  title: Text;
  kicker: string;
  summary: Text;
  highlights: Text[];
  tech: string[];
  links: { label: string; href: string; primary?: boolean }[];
  /** Optional video shown at the top of the card instead of the drawn illustration. */
  video?: { src: string; poster: string; label: string };
};

export const projects: Project[] = [
  {
    id: "snip",
    title: "Snip",
    kicker: "Full-stack · Edge · Live",
    summary:
      "A URL shortener with real-time click analytics by day and country, running as one Cloudflare Worker on a D1 database. I first built it on AWS, then moved it, going from six services to two.",
    highlights: [
      "Redirect and click counter in one atomic SQL statement (UPDATE … RETURNING)",
      "Analytics written after the redirect is sent, so they never slow it down",
      "Per-IP rate limiting, URL validation, and no stored IP addresses",
      "Original AWS version (CDK: CloudFront, S3, API Gateway, Lambda, DynamoDB) kept in git history",
    ],
    tech: ["TypeScript", "Cloudflare Workers", "D1 / SQLite", "AWS CDK"],
    links: [
      { label: "Live demo", href: "https://snip.jarod4li.workers.dev", primary: true },
      { label: "Code", href: "https://github.com/jarod4li/snip" },
    ],
  },
  {
    id: "tweeter",
    title: "Tweeter",
    kicker: "Full-stack · Serverless · BYU CS 340",
    summary:
      "A Twitter-style social network: register with a profile photo, post, follow, and scroll an infinitely paging feed. A React frontend talks to about 15 AWS Lambda functions backed by DynamoDB and S3.",
    highlights: [
      "Model-View-Presenter frontend: logic lives in presenters and is unit-tested without rendering",
      "Shared TypeScript package, so client and server compile against the same API types",
      "Fan-out-on-write feeds and cursor-based pagination in DynamoDB",
      "Found and fixed a fan-out bug that hung posting for users with more than 25 followers",
    ],
    tech: ["React", "TypeScript", "AWS Lambda", "DynamoDB", "S3", "Jest"],
    links: [{ label: "Code", href: "https://github.com/jarod4li/new-tweeter", primary: true }],
  },
  {
    id: "chess",
    title: "Multiplayer Chess",
    kicker: "Client / Server · Java · BYU CS 240",
    summary:
      "Online chess played from the terminal: a Java client and server that talk over HTTP and WebSockets, with users, games and moves stored in MySQL.",
    highlights: [
      "Full rules engine with castling, en passant and promotion",
      "Verified with perft move counts against published values (up to 197,281 positions)",
      "Real-time play and observers over WebSockets",
      "Closed server holes that let observers move pieces or resign for a player",
    ],
    tech: ["Java", "WebSocket", "MySQL", "JUnit", "Maven"],
    links: [{ label: "Code", href: "https://github.com/jarod4li/winterChess", primary: true }],
  },
  {
    id: "game",
    title: "TooTwisted",
    kicker: "Game dev · Unity 6 · Mobile",
    summary: "A hyper-casual mobile game built in Unity 6: climb a rotating tower of stairs, dodge obstacles, and chase a high score, with visual effects synced to the music.",
    highlights: [
      "Character and tower selection, achievements, and best-score tracking",
      "Game feel: squash-and-stretch, haptics, and effects synced to the music beat",
      "Weather, fog, sky presets, and stylized water for distinct stage looks",
    ],
    tech: ["Unity 6", "C#", "Mobile"],
    links: [{ label: "Watch trailer", href: "/media/tootwisted-trailer.mp4", primary: true }],
    video: {
      src: "/media/tootwisted-trailer.mp4",
      poster: "/media/tootwisted-poster.jpg",
      label: "TooTwisted gameplay trailer",
    },
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "C#", "SQL", "HTML / CSS"] },
  { group: "Frontend", items: ["React", "Vite", "React Router", "Bootstrap", "Responsive design"] },
  { group: "Backend & cloud", items: ["Node.js", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "Cloudflare Workers", "D1", "MySQL", "WebSockets"] },
  { group: "Practices & tools", items: ["Git & GitHub", "Infrastructure as code (CDK)", "Unit testing (Jest, JUnit)", "Design patterns", "Unity"] },
];
