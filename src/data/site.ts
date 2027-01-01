// All site copy lives here. Wrap a phrase in **double asterisks** to highlight it.

export const person = {
  name: "Avadhut Thorat",
  role: "Senior Frontend Engineer",
  url: "https://avadhutthorat.github.io",
  email: "avadhutthorat40@gmail.com",
  resume: "/avadhut-resume.pdf",
  github: "https://github.com/avadhutthorat",
  linkedin: "https://www.linkedin.com/in/avadhutthorat/",
  codesandbox: "https://codesandbox.io/u/avadhutthorat",
};

export const jobs = [
  {
    company: "Fabric",
    about: "SaaS platform for e-commerce merchants",
    title: "Software Development Engineer II",
    period: "Oct 2021 – Jul 2025",
    points: [
      "Made large product lists respond to search **about 35% faster** with pagination, selective virtualization and React concurrent rendering.",
      "Led the move to a modern design system, which made UI development cycles **40% faster**.",
      "Set coding standards, CI pipelines and performance benchmarks that took Lighthouse scores **from 77 to over 90**.",
      "Designed schema-driven forms for catalog setup and data import, so customers could onboard and manage products **20% faster**.",
      "Built batch editing with background saves and a draft, pending and published workflow.",
      "Added role-based UI rendering, Zod schema validation and one consistent system for error messages.",
    ],
  },
  {
    company: "Globant",
    about: "Global IT services and consulting",
    title: "Web UI Developer",
    period: "Aug 2020 – Oct 2021",
    points: [
      "Developed the security and account sub-applications for Openbank, covering savings, payroll and current accounts.",
      "Built a shared set of UI components that cut development time **by 25%**.",
    ],
  },
  {
    company: "Optymyze",
    about: "Sales performance management SaaS",
    title: "Front End Developer",
    period: "Jun 2019 – Aug 2020",
    points: [
      "Migrated legacy JavaServer Faces features to React.",
      "Developed reusable React components that raised code reuse across teams **by 30%**.",
    ],
  },
  {
    company: "Atos",
    about: "Global IT services, R&D division",
    title: "Software Engineer",
    period: "Feb 2017 – May 2019",
    points: ["Developed R&D solutions for internal platforms with JavaScript and React."],
  },
];

export const projects = [
  {
    title: "Text Generator",
    description:
      "Generates placeholder text by the paragraph, ready to copy into a design or a prototype.",
    stack: "React, Bacon Ipsum API",
    image: { src: "/text-generator.webp", width: 1200, height: 921 },
    alt: "Text Generator with a paragraph count, a format menu and a block of generated text",
    demo: "https://avadhutthorat.github.io/text-generator/",
    code: "https://github.com/avadhutthorat/text-generator",
  },
  {
    title: "Lyrics World",
    description: "Search for a song by title and read its lyrics.",
    stack: "React, Musixmatch API",
    image: { src: "/lyrics-world.webp", width: 1141, height: 382 },
    alt: "Lyrics World search page with a song title field and a Get Lyrics button",
    // The live app can't load songs: its cors-anywhere proxy refuses requests. Add the link back once fixed.
    demo: null,
    code: "https://github.com/avadhutthorat/lyricsworld",
  },
];

export const experiments = [
  {
    title: "Star rating",
    description: "A rating component in React",
    href: "https://ts9x68.csb.app/",
  },
  {
    title: "UI component library",
    description: "Components in React, TypeScript and vanilla JavaScript",
    href: "https://github.com/avadhutthorat/ui-component-library",
  },
  {
    title: "Offline website",
    description: "Page caching with a service worker",
    href: "https://github.com/avadhutthorat/offline-sw-site",
  },
  {
    title: "Express and Postgres API",
    description: "A CRUD API with Joi validation",
    href: "https://github.com/avadhutthorat/express-postgres-crud",
  },
];

export const skills = [
  ["Frontend", "JavaScript, TypeScript, React, Next.js, Redux, React Query, HTML, CSS, Tailwind"],
  ["Architecture", "Micro-frontends, design systems, performance, accessibility (WCAG 2.1)"],
  ["Testing", "Cypress, React Testing Library, Jest"],
  ["Backend", "Node.js, Express, Python, REST APIs, PostgreSQL"],
  ["Tooling", "Git, CI/CD, Webpack, Vite, Docker, AWS S3 and CloudFront"],
] as const;
