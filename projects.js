export const projects = [
  {
    slug: 'stress-tester',
    title: 'Worst-Case Stress Tester — SaaS Billing & Seat Flow',
    category: 'Design Engineering',
    role: 'Design Engineer',
    timeline: 'Dec 2026',
    liveUrl: '/demos/stress-tester',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline:
      '1-click stress-testable SaaS billing & seat UI proving CLS=0 skeleton parity, 80-char overflow containment, Slow 3G loading, empty states, and 500 error recovery.',
    metrics: [
      { label: 'Layout Shift', value: 'CLS = 0.000' },
      { label: 'Edge Cases', value: '5 / 5 Stress Modes' },
      { label: 'Containment', value: 'min-w-0 Truncation' },
    ],
    problem:
      'Most frontend & AI-generated UIs only demo the happy path and break on 80-character unbroken names, slow networks, empty states, or 500 API errors.',
    growthStrategy:
      'Built an embedded 1-click Stress Test Bar at the top of the flow so reviewers can immediately verify Happy Path, Overflow, Slow 3G, Empty State, and 500 Error + Retry.',
    engineering:
      'Engineered in React + Framer Motion with exact 64px skeleton row parity (CLS=0), CSS Flex/Grid min-w-0 truncation, tabular-nums billing math, and an inline 3-fix Engineering Spec drawer.',
    stack: ['React', 'Framer Motion', 'Tailwind CSS', 'CLS=0', 'Error Recovery'],
  },
  {
    slug: 'command-dock',
    title: 'CommandDock — Keyboard-First Workspace & Hold ⌘',
    category: 'Design Engineering',
    role: 'Design Engineer',
    timeline: 'Dec 2026',
    liveUrl: '/demos/command-dock',
    githubUrl: 'https://github.com/rachettisamarth3281',
    tagline:
      'Keyboard-first command dock featuring a 300ms Hold-⌘ shortcut overlay, 0ms instant key execution, and optimistic Pin/Archive mutations with automatic failure rollback.',
    metrics: [
      { label: 'Hold Threshold', value: '300ms Anti-Flicker' },
      { label: 'Key Execution', value: '0ms Instant' },
      { label: 'Mutations', value: 'Optimistic + Rollback' },
    ],
    problem:
      'Generic UI kits rely on mouse-only clicking, flicker on quick ⌘C/⌘V presses, or animate keyboard shortcuts—making power-user workflows feel sluggish.',
    growthStrategy:
      'Designed a 300ms Hold-⌘/Alt threshold to reveal ⌘1–⌘6 badges without flicker, paired with 0ms instant switching and a Simulate Failure toggle to prove rollback resilience.',
    engineering:
      'Built in React + Framer Motion with global keyboard listeners, / and ⌘K search focus, Esc reset, and optimistic state rollback toasts.',
    stack: ['React', 'Framer Motion', 'Keyboard A11y', 'Optimistic UI', 'Tailwind CSS'],
  },
];
