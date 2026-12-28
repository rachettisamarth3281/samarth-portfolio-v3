export const projects = [
  {
    slug: 'ride-booking',
    title: 'RideLink — 2-Sided Ride Booking',
    category: 'Product & Design Engineering',
    role: 'Design Engineer',
    timeline: 'Dec 2026',
    liveUrl: 'https://samarth-portfolio-v3.netlify.app/demos/ride-booking/',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Two connected screens (Rider + Driver) sharing one live state with timing-based cancel rules, preset messaging, and driver-cancel recovery.',
    metrics: [
      { label: 'Architecture', value: '2-Sided Live State' },
      { label: 'Rules', value: 'Dynamic Cancel Fee' },
      { label: 'Edge Cases', value: 'Driver Cancel Re-Match' },
    ],
    problem:
      'Static ride-booking mockups only show the happy path and ignore how rider and driver actions affect each other in real time.',
    growthStrategy:
      'Designed explicit timing rules: free cancellation before driver acceptance, ₹25 simulated fee after acceptance, and instant re-matching if a driver cancels.',
    engineering:
      'Built a shared-state split-screen prototype in vanilla JS with live ARIA announcements, Swiss-grid UI, and a 1-click Reset Demo control.',
    stack: ['Product Thinking', 'HTML5', 'CSS Grid', 'JavaScript', 'ARIA / A11y'],
  },
  {
    slug: 'seat-picker',
    title: 'CinePick — BookMyShow Seat Picker',
    category: 'Design Engineering',
    role: 'Design Engineer',
    timeline: 'Dec 2026',
    liveUrl: 'https://samarth-portfolio-v3.netlify.app/demos/seat-picker/',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Interactive 3-tier seat map implementing all 8 UI states, 6-seat cap validation, keyboard navigation, and checkout conflict recovery.',
    metrics: [
      { label: 'UI States', value: '8 / 8 Handled' },
      { label: 'Edge Case', value: 'Seat Conflict Recovery' },
      { label: 'Accessibility', value: 'Keyboard + ARIA' },
    ],
    problem:
      'Most seat-picker demos break when a seat is booked by another user mid-checkout or lack keyboard focus and limit feedback.',
    growthStrategy:
      'Added a "Simulate Conflict" button that marks a selected seat as sold and immediately suggests an available seat in the same price tier.',
    engineering:
      'Engineered with semantic grid buttons, :focus-visible rings, aria-live="assertive" conflict alerts, and live price calculation.',
    stack: ['HTML5', 'CSS Grid', 'JavaScript', 'State Machines', 'A11y'],
  },
  {
    slug: 'linkedin-tracker',
    title: 'Application Pulse — 2-Sided LinkedIn Tracker',
    category: 'Product & Design Engineering',
    role: 'Product Designer & Engineer',
    timeline: 'Dec 2026',
    liveUrl: 'https://samarth-portfolio-v3.netlify.app/demos/linkedin-tracker/',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline: 'Two-sided Applicant + Recruiter ATS prototype eliminating the job application black hole with withdraw locking and 1-click follow-ups.',
    metrics: [
      { label: 'Pain Point', value: '80+ Apps Untracked' },
      { label: 'Rule', value: 'Withdraw Locks on Review' },
      { label: 'Action', value: '1-Click Follow-Up DM' },
    ],
    problem:
      'Applicants applying to 80+ roles on LinkedIn lose track of which resume they sent, whether a recruiter viewed it, and when to follow up.',
    growthStrategy:
      'Connected Applicant and Recruiter views: applicants can withdraw only before review, and ghosted (14d+) roles surface a 1-click Follow-Up DM.',
    engineering:
      'Built with localStorage persistence, live search/filtering, clipboard API integration, and aria-live status feedback.',
    stack: ['Product Design', 'HTML5', 'CSS Grid', 'JavaScript', 'localStorage'],
  },
];
