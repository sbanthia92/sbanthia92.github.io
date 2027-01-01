// Edit this file to change name, nav and links across the site.
export const site = {
  name: 'Shubham Banthia',
  // Home page headline.
  tagline: 'I ship software by day and get paged by a tiny human at night. I\'m also a dogfather.',
  description: 'Staff-level software engineer building production AI agents. 10+ years at Amazon, Oracle and Harness.',
  email: 'sbanthia92@gmail.com',
  social: [
    { label: 'GitHub', url: 'https://github.com/sbanthia92' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shubhambanthia' },
    // { label: 'X', url: '' },
  ],
  // Style-guide commit that ui.css, theme.js and reveal.js load from (jsDelivr). Pinned because
  // jsDelivr caches @main for days. Bump it to the guide's latest main commit after a guide change.
  guideRef: 'e5801587f4a073b2fa39598894ef46016979f3ea',
  // Cloudflare Web Analytics site token (Analytics & Logs > Web Analytics). Empty = no analytics script.
  cfBeaconToken: '8fbdc7758da440cda798b0c48b7cbe8c',
  nav: [
    { label: 'Professional experience', href: '/experience' },
    { label: 'Personal projects', href: '/projects' },
    { label: 'Articles', href: '/articles' },
    { label: 'About', href: '/about' },
  ],
};

export const education = [
  { degree: 'MS, Computer Science and Engineering', school: 'Santa Clara University', year: '2016' },
  { degree: 'BE, Electronics Engineering', school: 'University of Mumbai', year: '2014' },
];

export const skills = [
  { group: 'AI', items: 'Claude API, MCP, multi-agent systems, agent evals (seeded-error harnesses, LLM-as-judge), tool calling, structured outputs, prompt caching, model routing, Ollama, Claude Code, Codex' },
  { group: 'Languages', items: 'Python, Java (Spring), TypeScript/Node.js, Go, SQL, Ruby (Rails)' },
  { group: 'Cloud & DevOps', items: 'AWS (Security Guardian certified), OCI, GCP/GKE, Kubernetes, Docker, Terraform, CI/CD' },
];

// Work shown on the home page: a plain title for what was built and at most one number each.
// Newest first, in the order of the jobs.
// Facts come from the public resume; see CLAUDE.md content rules.
export const highlights = [
  { where: 'Oracle', title: 'An AI agent for safer operations', text: 'Turns plain-English requests into safe commands and asks a human before anything risky. Used by 100+ engineers.' },
  { where: 'Amazon', title: 'A calmer, safer on-call', text: 'Led a DevSecOps overhaul for AWS hardware validation. High-severity tickets fell by about 80%.' },
  { where: 'Amazon', title: 'Catching problems before release', text: 'Built a pre-production environment across 12 teams for AWS hardware validation, so critical issues surface before customers see them.' },
  { where: 'Harness', title: 'GitOps, from zero to one', text: 'Built core modules of a new product from scratch and helped bring on its first external customers.' },
  { where: 'Amazon', title: 'Phone verification for AWS', text: 'Brought it in-house and rolled it out country by country, without a single rollback. It saves millions a year.' },
  { where: 'Amazon', title: 'A blueprint for other teams', text: "Architected Physical Stores' first native AWS service. It became the blueprint for hundreds of microservices." },
];
