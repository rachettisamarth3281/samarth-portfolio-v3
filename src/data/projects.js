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
