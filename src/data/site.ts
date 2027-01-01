// All site copy lives here. Wrap a phrase in **double asterisks** to highlight it.

export const person = {
  name: "Avadhut Thorat",
  role: "Full Stack Developer",
  url: "https://avadhutthorat.github.io",
  email: "avadhutthorat40@gmail.com",
  resume: "/avadhut-resume.pdf",
  github: "https://github.com/avadhutthorat",
  linkedin: "https://www.linkedin.com/in/avadhutthorat/",
  codesandbox: "https://codesandbox.io/u/avadhutthorat",
};

export const jobs = [
  {
    company: "FunnelStory AI",
    about: "AI-powered customer intelligence platform",
    title: "Senior UI Engineer",
    period: "Nov 2025 – Present",
    points: [
      "Built a **visual workflow builder for AI agents** in React and TypeScript, where users connect triggers, conditions and actions on a canvas.",
      "Built **REST endpoints and tuned PostgreSQL queries** in the Go backend.",
      "Delivered the frontend for Outcome Agents, from agent setup and account selection to impact reports.",
      "Built settings for managing LLMs, including model selection, parameter tuning and prompt configuration.",
      "Improved app performance by lazy-loading heavy UI, memoizing charts and virtualizing large tables.",
      "Standardized the MUI and Tailwind design system with shared page layouts, accessible controls and lint rules.",
    ],
  },
  {
    company: "Fabric",
    about: "Headless commerce platform whose customers have included GNC and Chico’s",
    title: "Software Development Engineer II",
    period: "Oct 2021 – Jul 2025",
    points: [
      "Led frontend development of the product information (PIM) and order management (OMS) products with React and Next.js.",
      "Built **REST APIs in Node.js and Express** for product management, order processing, inventory tracking and user authentication.",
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
      "Developed the security and account sub-applications for Openbank, Santander’s digital bank, covering savings, payroll and current accounts.",
      "Built a shared set of UI components that cut development time **by 25%**, following design system and accessibility guidelines.",
      "Built a proof-of-concept **authentication service in Node.js and Express**, with bcrypt password hashing, password reset and JWT-protected routes.",
    ],
  },
  {
    company: "Optymyze",
    about: "No-code platform for sales commissions, quotas and territories",
    title: "Front End Developer",
    period: "Jun 2019 – Aug 2020",
    points: [
      "Migrated legacy JavaServer Faces features to React.",
      "Developed reusable React components that raised code reuse across teams **by 30%**.",
      "Set up CI/CD pipelines with GitHub Actions.",
      "Ran Node.js proofs of concept to test whether new backend features were feasible.",
    ],
  },
  {
    company: "Atos",
    about: "Global IT services and consulting",
    title: "Software Engineer",
    period: "Feb 2017 – May 2019",
    points: [
      "Supported enterprise integrations on the webMethods platform.",
    ],
  },
];

export const leadership = [
  "Ran frontend architecture reviews across teams, which reduced defects **by 25%**.",
  "Mentored junior developers and led knowledge-sharing sessions on React and performance.",
];

export const api = {
  title: "BookStore API",
  description:
    "A REST API for publishing and managing books. Authors sign in, upload a cover and a PDF, and can only edit books they own.",
  details: [
    "JWT authentication with bcrypt-hashed passwords",
    "Request validation with Joi and one central error handler",
    "File uploads through Multer to Cloudinary",
  ],
  stack: "Node.js, Express, TypeScript, MongoDB",
  code: "https://github.com/avadhutthorat/BookStore",
  routes: [
    ["POST", "/api/v1/users/register"],
    ["POST", "/api/v1/users/login"],
    ["GET", "/api/v1/books"],
    ["POST", "/api/v1/books/create"],
    ["PATCH", "/api/v1/books/:bookId"],
    ["DELETE", "/api/v1/books/:bookId"],
  ],
};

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
    title: "Express and Postgres API",
    description: "A layered CRUD API with parameterized SQL, a database trigger and Joi validation",
    href: "https://github.com/avadhutthorat/express-postgres-crud",
  },
  {
    title: "Real-time chat",
    description: "Live messaging over WebSockets with Express and Socket.IO",
    href: "https://github.com/avadhutthorat/Chat-App",
  },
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
];

export const skills = [
  ["Frontend", "JavaScript, TypeScript, React, Next.js, Redux, React Query, HTML, CSS, Tailwind"],
  ["Backend", "Node.js, Express, Go, REST APIs, JWT authentication, PostgreSQL, MongoDB, Socket.IO, Python"],
  ["Architecture", "Micro-frontends, design systems, performance, accessibility (WCAG 2.1)"],
  ["Testing", "Cypress, React Testing Library, Jest"],
  ["Tooling", "Git, CI/CD, Webpack, Vite, Docker, AWS S3 and CloudFront"],
] as const;
