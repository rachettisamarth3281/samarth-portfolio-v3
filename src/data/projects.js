export const projects = [
  {
    slug: 'ai-lead-triage',
    title: 'AI Lead-Routing & Email Triage Workflow',
    category: 'AI Operations & Automation',
    role: 'AI Automation Specialist',
    timeline: 'Dec 2026',
    liveUrl: '/demos/ai-triage',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Automated no-code pipeline connecting Gmail, LLM classification, and Notion/WhatsApp to route inbound leads in <60 seconds.',
    metrics: [
      { label: 'Tools', value: 'Make.com / n8n' },
      { label: 'Response', value: '<60s Automated' },
      { label: 'Manual Work', value: '-85% Reduced' },
    ],
    problem:
      'Operations and sales teams waste hours manually reading inbound emails, classifying lead intent, and copying data into spreadsheets or CRMs.',
    growthStrategy:
      'Designed an automated triage workflow: Inbound Email -> LLM Intent Classifier (JSON output) -> Instant Notion CRM log + WhatsApp/Slack alert for high-priority leads.',
    engineering:
      'Built using visual workflow nodes, structured prompt templates with strict JSON output schemas, and webhook triggers.',
    stack: ['Make.com', 'n8n', 'Prompt Engineering', 'JSON', 'Webhooks'],
  },
  {
    slug: 'pulse-ui',
    title: 'PulseUI — Design System & Cmd+K',
    category: 'Design Engineering',
    role: 'Design Engineer',
    timeline: 'Nov 2026',
    liveUrl: '/demos/pulse-ui',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Interactive React + Tailwind component playground with a working Cmd+K palette, live token switcher, and copyable code.',
    metrics: [
      { label: 'Shortcut', value: 'Cmd+K Palette' },
      { label: 'Stack', value: 'React + Motion' },
      { label: 'Focus', value: 'Design Tokens' },
    ],
    problem:
      'Static Figma style guides go stale the moment developers start coding. Teams need a single source of truth where tokens and interactions are testable live.',
    growthStrategy:
      'Built an interactive playground where stakeholders and engineers can test accent tokens, spring physics, and copy production-ready React snippets in 1 click.',
    engineering:
      'Engineered with React hooks for keyboard listeners (Cmd+K / Esc), Framer Motion layout springs, and dynamic CSS token injection.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Design Tokens', 'Figma'],
  },
  {
    slug: 'estatelead',
    title: 'EstateLead v2 — SaaS & ROI Engine',
    category: 'Growth & Product System',
    role: 'Design Engineer & Growth Designer',
    timeline: 'Sep 2026',
    liveUrl: '/demos/estatelead-v2',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'High-converting SaaS landing system engineered to turn slow real-estate lead response into <60s WhatsApp & audit bookings.',
    metrics: [
      { label: 'Core Hook', value: '<60s Response' },
      { label: 'Stack', value: 'Figma + HTML/CSS/JS' },
      { label: 'Conversion Path', value: 'Audit + WhatsApp' },
    ],
    problem:
      'Small and mid-sized real estate agencies lose 40%+ of inbound property leads because follow-ups take hours. Generic agency sites bury the value proposition under buzzwords.',
    growthStrategy:
      'Structured the page around pain-agitation copy ("Stop Losing Property Deals Due to Slow Response"), a clear <60-second speed-to-lead promise, and dual low-friction CTAs (Book Free System Audit + direct WhatsApp trigger).',
    engineering:
      'Designed a modular component system in Figma and hand-coded the responsive layout using semantic HTML5, CSS Grid/Flexbox, and vanilla JavaScript—deployed as a lightweight static build on Netlify with zero framework bloat.',
    stack: ['Figma', 'HTML5', 'CSS3', 'JavaScript', 'Conversion UX', 'Netlify'],
  },
  {
    slug: 'zepto-teardown',
    title: 'Zepto Micro-UX & Retention Teardown',
    category: 'Growth Design Case Study',
    role: 'Growth Designer',
    timeline: 'Aug 2026',
    liveUrl: '/demos/zepto-ux',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Deconstructing 4 subtle micro-UX triggers inside Zepto that drive impulse cart additions and repeat ordering.',
    metrics: [
      { label: 'Focus', value: 'Retention & AOV' },
      { label: 'Triggers', value: '4 Micro-UX Patterns' },
      { label: 'Format', value: 'Visual Carousel' },
    ],
    problem:
      'Quick-commerce apps compete on 10-minute delivery, which is a logistics commodity. Retaining users without burning cash on endless discounts requires product-led behavioral loops.',
    growthStrategy:
      'Analyzed Zepto’s checkout and home feed: (1) Loss-aversion free-delivery progress bar, (2) Zero-search 1-tap reordering, (3) Hyper-local time scarcity, and (4) Conversational push notifications.',
    engineering:
      'Designed a 5-slide editorial breakdown and published it as a LinkedIn document carousel to demonstrate product-led growth thinking.',
    stack: ['Growth UX', 'Behavioral Psychology', 'Figma', 'Product Teardown'],
  },
  {
    slug: 'linkedin-tracker',
    title: 'Application Pulse — LinkedIn Tracker',
    category: 'Product & Design Engineering',
    role: 'Product Designer & Engineer',
    timeline: 'Dec 2026',
    liveUrl: 'https://samarth-portfolio-v3.netlify.app/demos/linkedin-tracker/',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Redesigning LinkedIn job tracking to eliminate the application black hole with ghosting detection, resume versioning, and 1-click follow-ups.',
    metrics: [
      { label: 'Pain Point', value: '80+ Apps Untracked' },
      { label: 'Action', value: '1-Click Follow-Up' },
      { label: 'Build', value: 'Interactive Prototype' },
    ],
    problem:
      'Applicants applying to 80+ roles on LinkedIn lose track of which resume they sent, whether a recruiter viewed it, and when to follow up.',
    growthStrategy:
      'Built a status pipeline (Applied -> Viewed -> Interview -> Ghosted 14d+) with a 1-click "Copy Follow-Up DM" button to turn passive waiting into active outreach.',
    engineering:
      'Engineered an accessible Swiss-grid interactive prototype with live search, status filtering, clipboard integration, and aria-live feedback.',
    stack: ['Product Design', 'HTML5', 'CSS Grid', 'JavaScript', 'ARIA / A11y'],
  },
  {
    slug: 'sprint-board',
    title: 'Sprint Board — Design Engineering',
    category: 'Design Engineering',
    role: 'Design Engineer',
    timeline: 'Dec 2026',
    liveUrl: 'https://samarth-portfolio-v3.netlify.app/demos/sprint-board/',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Swiss-grid interactive Kanban board built from scratch with accessible modal focus management, aria-live announcements, and localStorage persistence.',
    metrics: [
      { label: 'Concepts', value: '20 / 20 Built' },
      { label: 'Accessibility', value: 'ARIA + Keyboard' },
      { label: 'Persistence', value: 'localStorage' },
    ],
    problem:
      'Most beginner task boards ignore keyboard navigation, screen-reader feedback, empty states, and reduced-motion preferences.',
    growthStrategy:
      'Designed with a tactile Swiss-grid aesthetic (hard offset shadows, color-coded columns, and priority stripes) to stand out from generic SaaS templates.',
    engineering:
      'Implemented CSS Design Tokens, fluid clamp() typography, Container Queries, accessible Esc/focus-return modal, and prefers-reduced-motion support.',
    stack: ['HTML5', 'CSS Grid', 'Design Tokens', 'JavaScript', 'ARIA / A11y'],
  },
];
