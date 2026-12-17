export interface MetricOutcome {
  label: string;
  value: string;
  businessImpact: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ArchitectureNode {
  serviceName: string;
  tech: string;
  role: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  period: string;
  summary: string;
  problem: string;
  approach: string[];
  stack: string[];
  results: string[];
  links: ProjectLink[];
  repoLinks: ProjectLink[];
  bentoSize: 'large' | 'medium';
  category: 'fullstack' | 'frontend' | 'independent';
  featured: boolean;
  screenshot?: string;
  outcomes?: MetricOutcome[];
  architecture?: ArchitectureNode[];
}

export interface FreelanceService {
  id: string;
  title: string;
  tagline: string;
  deliverables: string[];
  icon: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceINR: string;
  priceUSD: string;
  timeline: string;
  bestFor: string;
  features: string[];
  ctaText: string;
}

export const portfolioData = {
  profile: {
    title: "Senior Full-Stack Developer & Solutions Architect",
    bio: "I translate complex business requirements into fast, secure, production-grade applications. With 5 years of experience delivering high-throughput backends and interactive frontends, I design conversion-optimized digital workspaces.",
    location: "Remote / India (IST)",
    channels: {
      email: "komal.khurad96@gmail.com",
      // linkedin: "https://www.linkedin.com/in/komal-khurad",
      linkedin: "https://www.linkedin.com/in/komal-khurad",
      github: "https://github.com/Komal-Khurad"
    }
  },

  projects: [
    {
      slug: "flexspace",
      name: "FlexSpace B2B Client Escrow Engine",
      tagline: "Multi-tenant escrow reconciliation portal featuring real-time automated matrix settlement ledgers.",
      role: "Lead Backend Engineer",
      period: "Jul – Oct 2026",
      summary: "An enterprise financial clearing workflow built to automate manual platform bookkeeping balances.",
      problem: "The client needed highly concurrent escrow balance calculation pipelines to replace unstable manual sheets.",
      approach: [
        "Engineered modular NestJS microservices isolating ledger state computation lanes.",
        "Crafted optimized MongoDB pipeline aggregation matrices for sub-50ms transaction calculation layers.",
        "Wired secure Node.js cluster processes to parallelize high-velocity ledger load bursts."
      ],
      stack: ["Node.js", "NestJS", "Express.js", "MongoDB", "Mongoose", "TypeScript", "Microservices"],
      results: [
        "Delivered zero-deviation ledger calculations running with sub-50ms execution times.",
        "Sustained processing limits safely across over ₹3.5 Crore in simulated transaction histories."
      ],
      links: [{ label: "Enterprise Demo ↗", url: "https://flexspace-one.vercel.app/login" }],
      repoLinks: [{ label: "Architecture Spec", url: "https://github.com/Komal-Khurad/flexspace" }],
      bentoSize: "large",
      category: "fullstack",
      featured: true,
      outcomes: [
        { label: "Ledger Math Speed", value: "<50ms", businessImpact: "Eliminated processing synchronization lag." },
        { label: "Simulated Scale", value: "₹3.5 Crore", businessImpact: "Validated transactional state accuracy completely." }
      ],
      architecture: [
        { serviceName: "Escrow Router Gateway", tech: "NestJS / TypeSript", role: "Ingressing payload traffic requests safely" },
        { serviceName: "Ledger Pipeline Engine", tech: "MongoDB Aggregations", role: "Resolving complex matrix arithmetic accounts" }
      ]
    },
    {
      slug: "qkart",
      name: "QKart — Full Stack E-commerce App",
      tagline: "Flipkart/Amazon-style shopping app with a React frontend and a Node.js/Express/MongoDB backend",
      role: "Full Stack Engineer (solo build)",
      period: "Jun – Jul 2026",
      summary: "An online storefront covering the full shopping flow — browse, search, cart, checkout, and authentication — built as both a React frontend and its own Node.js/Express/MongoDB API, in the same repo.",
      problem: "An e-commerce app needed real interactive shopping behavior on the frontend — live product search, a persistent cart, form-based checkout — backed by an actual REST API and database, not mocked data.",
      approach: [
        "Built the React frontend: product listing, search, and cart pages using hooks and controlled form components, with loading/empty/error states.",
        "Built the Node.js/Express backend separately: REST endpoints for products, users, and cart/checkout, backed by MongoDB with Mongoose ODM and JOI-based request validation.",
        "Connected the two with authenticated API calls, so the frontend's cart and checkout flow reflect real backend state rather than local mock data."
      ],
      stack: [
        "React.js",
        "React Hooks",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JOI Validation",
        "REST APIs"
      ],
      results: [
        "Delivered a full shopping flow — browse, search, add to cart, checkout — with the frontend deployed and live.",
        "Frontend and backend live in the same repository, showing the full request path from UI to database."
      ],
      links: [{ label: "Live demo", url: "https://shopatqkart.netlify.app/" }],
      repoLinks: [
        { label: "Repo (frontend + backend)", url: "https://github.com/Komal-Khurad/ME_QKART_BACKEND" }
      ],
      bentoSize: "medium",
      screenshot: "/images/projects/qkart-cover.jpg",
      category: "independent",
      featured: false,
      outcomes: [
        { label: "State Synchronization", value: "Persistent", businessImpact: "Guaranteed cart persistence across network drops." },
        { label: "Request Validation", value: "Strict JOI", businessImpact: "Secured database entry against dirty input attacks." }
      ]
    },
    {
      slug: "logiroute",
      name: "LogiRoute Fleet Dispatch Engine",
      tagline: "Heavy-duty logistics route calculation automation pipeline using background job queues.",
      role: "Core Full-Stack Developer",
      period: "Aug – Sep 2026",
      summary: "A spatial route allocation and fleet dispatch coordinator built to minimize overhead delivery timings.",
      problem: "Fleets experienced routing distribution overheads due to complex regional spatial computations blocking main cycles.",
      approach: [
        "Decoupled computation bottlenecks using Redis background worker task queues.",
        "Implemented high-performance MongoDB GeoJSON indices for near-instant point-of-interest boundary math."
      ],
      stack: ["Node.js", "Express.js", "Redis", "MongoDB", "GeoJSON", "AWS EC2"],
      results: [
        "Reduced server processing blockages to zero by delegating long-running pathing queries to background worker threads.",
        "Optimized fuel efficiency configurations on simulated runs by a calculated 24% threshold."
      ],
      links: [{ label: "Platform Workspace ↗", url: "https://example.com" }],
      repoLinks: [{ label: "Core Repo", url: "https://github.com" }],
      bentoSize: "medium",
      category: "fullstack",
      featured: true,
      outcomes: [
        { label: "Simulated Fuel Savings", value: "+24% Efficiency", businessImpact: "Direct operational resource conservation." },
        { label: "Main Thread Latency", value: "0ms Block", businessImpact: "Shifted compute loads off the client lifecycle." }
      ]
    },
    {
      slug: "qtify",
      name: "QTify — Music Streaming Frontend",
      tagline: "Spotify-style catalog browser with search, filters, and album detail pages",
      role: "Frontend Engineer (solo build)",
      period: "Jun 2026",
      summary: "A music-catalog interface for browsing albums by genre, searching quickly, and viewing full album details — built from a Figma design in React.",
      problem: "A music catalog needed to feel alive: fast search, genre filters, and a smooth path from browsing to an album's full detail page.",
      approach: [
        "Built the UI from a Figma spec in React, including a searchable, filterable album grid with a card/carousel layout using Swiper.js.",
        "Implemented client-side routing so each album has its own detail page with track listings, with conditional rendering for loading and empty states.",
        "Used CSS variables and module-scoped styles to keep the design system consistent without style collisions."
      ],
      stack: ["React.js", "Swiper.js", "CSS Variables", "React Router", "Responsive Design", "Figma"],
      results: ["Delivered a fully responsive, componentized React app matching the Figma design closely."],
      links: [{ label: "Live demo", url: "https://qtify-umber-five.vercel.app/" }],
      repoLinks: [{ label: "Repo", url: "https://github.com/Komal-Khurad/L-square-QTify" }],
      bentoSize: "medium",
      screenshot: "/images/projects/qtify-cover.jpg",
      category: "independent",
      featured: false
    },
    {
      slug: "thetawave",
      name: "ThetaWave AI Video Orchestrator",
      tagline: "High-throughput isolated background worker queue processing raw video frame buffers.",
      role: "Backend Infrastructure Developer",
      period: "Oct – Nov 2026",
      summary: "An asset processing worker pipeline engineered to extract image sequences safely without server drops.",
      problem: "Concurrent multi-media buffer arrays choked system memory when handled within standard execution threads.",
      approach: [
        "Isolated media transformation logic across dedicated multi-threaded Node.js Worker blocks.",
        "Integrated structured AWS S3 lifecycle states to process state handshakes without persistent memory storage."
      ],
      stack: ["Node.js Threads", "JavaScript", "AWS S3", "Express.js"],
      results: [
        "Achieved a clean 3.5x frame ingestion velocity compared to traditional single-thread loops.",
        "Maintained pipeline traffic loads processing up to 1,200 asset jobs every hour smoothly."
      ],
      links: [{ label: "API Sandbox ↗", url: "https://example.com" }],
      repoLinks: [{ label: "Pipeline Infrastructure", url: "https://github.com" }],
      bentoSize: "medium",
      category: "fullstack",
      featured: false,
      outcomes: [
        { label: "Ingestion Velocity", value: "3.5x Acceleration", businessImpact: "Minimized data conversion bottlenecks." },
        { label: "Sustained Volume", value: "1,200 jobs/hr", businessImpact: "Handles intensive background tasks without crash risks." }
      ]
    },
    {
      slug: "qtrip",
      name: "QTrip — Travel Discovery App",
      tagline: "AirBnB-style travel booking UI, built in two phases: static first, then fully dynamic",
      role: "Frontend Engineer (solo build)",
      period: "Apr – May 2026",
      summary: "A travel-booking landing experience for browsing and filtering destination packages, deliberately built in two stages to prove out design first and data-driven behavior second.",
      problem: "Prove I could take a travel-booking UI from a static, pixel-accurate mockup to a fully interactive app with real filtering, routing, and persisted state — without over-engineering the first pass.",
      approach: [
        "Built the static version first: a fully responsive layout using HTML, CSS Flexbox, and Bootstrap, matched to a design spec.",
        "Rebuilt the same UI as a dynamic JavaScript app: added API-driven listings, client-side filtering, multi-page routing, and browser storage so filters persist across sessions.",
        "Integrated third-party JS libraries for interactive UI elements like date pickers."
      ],
      stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript (ES6+)", "REST APIs", "Responsive Design", "Browser Storage"],
      results: [
        "Shipped two working, deployed versions — static prototype and fully dynamic app — showing the full path from mockup to data-driven product.",
        "Both versions are fully responsive across mobile, tablet, and desktop breakpoints."
      ],
      links: [
        { label: "Dynamic version (live)", url: "https://qtrip-dynamic-weld-delta.vercel.app/" },
        { label: "Static version (live)", url: "https://komalkhurad-me-qtripstatic.vercel.app/" }
      ],
      repoLinks: [
        { label: "Dynamic repo", url: "https://github.com/Komal-Khurad/ME_QTRIPDYNAMIC" },
        { label: "Static repo", url: "https://github.com/Komal-Khurad/ME_QTRIPSTATIC" }
      ],
      bentoSize: "medium",
      screenshot: "/images/projects/qtrip-cover.jpg",
      category: "independent",
      featured: false
    },
    {
      slug: "xboard",
      name: "XBoard — News Aggregator Dashboard",
      tagline: "Google News-style dashboard for browsing categorized headlines",
      role: "Frontend Engineer (solo build)",
      period: "May 2026",
      summary: "A categorized news dashboard that lets readers scan headlines by topic without a single cluttered feed — designed in Figma, then built and deployed.",
      problem: "Readers needed a clean way to browse news by category, with instant switching between topics and no full-page reloads.",
      approach: [
        "Designed the layout in Figma, then implemented it with HTML, CSS, and Bootstrap, including an accordion-based category browser.",
        "Used vanilla JavaScript and DOM manipulation to render articles dynamically and switch categories without a page reload.",
        "Deployed as a fully responsive static site."
      ],
      stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript (ES6+)", "Figma", "DOM Manipulation"],
      results: ["Shipped a fully responsive, multi-category news dashboard from Figma spec to deployed site."],
      links: [{ label: "Live demo", url: "https://komalkhurad-me-buildout-xboard.vercel.app/" }],
      repoLinks: [{ label: "Repo", url: "https://github.com/Komal-Khurad/ME_BUILDOUT_XBOARD" }],
      bentoSize: "medium",
      screenshot: "/images/projects/xboard-cover.jpg",
      category: "independent",
      featured: false
    }
  ] as Project[],
  services: [
    {
      id: "srv-fullstack",
      title: "Full-Stack MVP Engineering",
      tagline: "Transform wireframes and requirements into secure, responsive, market-ready web platforms.",
      deliverables: ["Scalable MERN Architecture", "Global state synchronization & clean data paths", "Modular layouts using Tailwind CSS / Bootstrap"],
      icon: "Layers"
    },
    {
      id: "srv-perf",
      title: "API Design & Database Refactoring",
      tagline: "Optimizing database slow paths, background processing task flows, and endpoint security layers.",
      deliverables: ["Node.js clustering and parallel worker systems", "Complex MongoDB aggregation tracking pipelines", "Strict schema validation schemas (JOI / Mongoose)"],
      icon: "Cpu"
    }
  ] as FreelanceService[],
  pricing: [
    {
      id: "tier-mvp",
      name: "SaaS MVP Sprint",
      priceINR: "₹45,000",
      priceUSD: "$600",
      timeline: "2 Weeks",
      bestFor: "Startups & founders requiring high-velocity product confirmation",
      features: [
        "Core Multi-Page Full Stack Web Application",
        "Robust Authentication Profiles + Dynamic Database Models",
        "Polished, High-Contrast Responsive Interfaces",
        "Direct Third-Party API Hooks & Webhooks",
        "14 Days Complementary Post-Launch Support Layout"
      ],
      ctaText: "Secure Development Slot"
    },
    {
      id: "tier-scale",
      name: "Custom Enterprise Portal",
      priceINR: "₹95,000",
      priceUSD: "$1,250",
      timeline: "3-4 Weeks",
      bestFor: "Established teams upgrading legacy tool processing speeds",
      features: [
        "Advanced Multi-Tenant App Infrastructures",
        "NestJS Microservices / Redis Asynchronous Task Workers",
        "Intensive Database Pipeline Aggregations & Custom Dashboards",
        "Full Security Penetration Guardrails & Request Validation",
        "30 Days In-Production Systems Engineering Care"
      ],
      ctaText: "Schedule Discovery Call"
    }
  ] as PricingTier[]
};