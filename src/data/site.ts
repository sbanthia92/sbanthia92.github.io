// Edit this file to change name, nav and links across the site.
export const site = {
  name: 'Shubham Banthia',
  // Home hero, above the headline: who I am, then a light line about me (owner's pick).
  tagline: 'Staff-level software engineer',
  taglineNote: 'I build AI agents by day and get paged by a tiny human at night.',
  description: 'Staff-level software engineer building production AI agents. 10+ years at Amazon, Oracle and Harness.',
  email: 'sbanthia92@gmail.com',
  social: [
    { label: 'GitHub', url: 'https://github.com/sbanthia92' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shubhambanthia' },
    // { label: 'X', url: '' },
  ],
  // Style-guide commit that ui.css, theme.js and reveal.js load from (jsDelivr). Pinned because
  // jsDelivr caches @main for days. Bump it to the guide's latest main commit after a guide change.
  guideRef: 'a3213d3b455d9376fd3e0da8e32dd4edcc8d565c',
  // Cloudflare Web Analytics site token (Analytics & Logs > Web Analytics). Empty = no analytics script.
  cfBeaconToken: '8fbdc7758da440cda798b0c48b7cbe8c',
  nav: [
    { label: 'Professional experience', href: '/experience' },
    { label: 'Personal projects', href: '/projects' },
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

// Headline numbers shown on the home page, biggest impact first. From the public resume, but
// as percentages or rounded (no raw counts or dollar figures); see CLAUDE.md content rules.
export const highlights = [
  { stat: '−45%', label: 'customer-service cases after bringing AWS phone PIN verification in-house, saving millions a year with zero rollbacks', where: 'Amazon' },
  { stat: '+40%', label: 'conversion on AWS account sign-up after moving it off a legacy backend, with 55% lower latency', where: 'Amazon' },
  { stat: '100+ engineers', label: 'use the LLM ops agent I architected as the safe-ops standard; production incidents fell by over 80%', where: 'Oracle' },
  { stat: '−80%', label: 'high-severity tickets after a DevSecOps overhaul; deploy cycles 78% shorter', where: 'Amazon' },
  { stat: '−65%', label: 'time to finalize a store planogram, on a service that became the blueprint for hundreds of microservices', where: 'Amazon' },
  { stat: '−97%', label: 'P99 latency on OCI infrastructure APIs, and CI builds 70% faster', where: 'Oracle' },
];
