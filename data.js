/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY — everything on the site is generated from it.
   Replace the placeholder text, links and projects with your own.
------------------------------------------------------------------- */
const PORTFOLIO = {
  name: "Your Name",
  initials: "YN",
  role: "Full-Stack Developer",
  greeting: "Hi, I'm",
  tagline:
    "I design and build fast, accessible web apps — from clean interfaces to reliable APIs.",
  email: "you@example.com",
  resume: "", // e.g. "resume.pdf" (put the file next to index.html) — leave empty to hide the button

  socials: [
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-username" },
    { label: "X / Twitter", url: "https://x.com/your-username" }
  ],

  about: [
    "I'm a developer who enjoys turning messy problems into simple, well-crafted products. I care about performance, accessibility and code that is pleasant to maintain.",
    "Outside of work you'll find me contributing to open source, writing about what I learn, and exploring new tools."
  ],

  stats: [
    { value: "3+", label: "Years experience" },
    { value: "25+", label: "Projects shipped" },
    { value: "10+", label: "Open-source contributions" }
  ],

  skills: [
    { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS"] },
    { group: "Backend", items: ["Node.js", "Python", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB"] },
    { group: "Tools & Cloud", items: ["Git & GitHub", "Docker", "Vercel", "GitHub Actions", "Linux", "Figma"] }
  ],

  // "tags" drive the filter buttons automatically.
  projects: [
    {
      title: "TaskFlow",
      description: "A kanban-style task manager with drag-and-drop, offline support and real-time sync.",
      tags: ["React", "Node.js", "MongoDB"],
      repo: "https://github.com/your-username/taskflow",
      live: "https://example.com"
    },
    {
      title: "DataLens",
      description: "Interactive dashboard that turns CSV uploads into shareable charts in seconds.",
      tags: ["Python", "Data Viz"],
      repo: "https://github.com/your-username/datalens",
      live: ""
    },
    {
      title: "Weatherly",
      description: "Minimal weather app with hourly forecasts, geolocation and an installable PWA shell.",
      tags: ["JavaScript", "PWA", "API"],
      repo: "https://github.com/your-username/weatherly",
      live: "https://example.com"
    },
    {
      title: "Snippet Vault",
      description: "CLI + web app to save, search and sync code snippets across machines.",
      tags: ["Python", "FastAPI", "CLI"],
      repo: "https://github.com/your-username/snippet-vault",
      live: ""
    }
  ],

  experience: [
    {
      role: "Software Engineer",
      company: "Company Name",
      period: "2024 — Present",
      points: [
        "Built and shipped customer-facing features used by 50k+ monthly users.",
        "Cut page load time by 40% through code-splitting and image optimisation."
      ]
    },
    {
      role: "Junior Developer",
      company: "Another Company",
      period: "2022 — 2024",
      points: [
        "Developed internal tools that saved the support team ~10 hours per week.",
        "Introduced automated testing and CI, reducing production bugs."
      ]
    },
    {
      role: "B.Sc. Computer Science",
      company: "Your University",
      period: "2018 — 2022",
      points: ["Graduated with honours; focus on software engineering and databases."]
    }
  ],

  contactText:
    "I'm open to freelance projects and full-time opportunities. If you have an idea or just want to say hi, my inbox is always open."
};
