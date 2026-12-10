// Edit this file to change name, nav, links and interests across the site.
export const site = {
  name: 'Shubham Banthia',
  tagline: 'Staff-level software engineer',
  description: 'Staff-level software engineer building production AI agents. 10 years at Amazon, Oracle and Harness.',
  email: 'sbanthia92@gmail.com',
  social: [
    { label: 'GitHub', url: 'https://github.com/sbanthia92' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shubhambanthia' },
    // { label: 'X', url: '' },
  ],
  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Experience', href: '/experience' },
    { label: 'Writing', href: '/writing' },
    { label: 'About', href: '/about' },
  ],
};

// Add hobbies here. Each item: title + short line. Empty list shows a placeholder.
export const interests: { title: string; note: string }[] = [
  // { title: 'Running', note: 'Why you like it.' },
];

export const education = [
  { degree: 'MS, Computer Science and Engineering', school: 'Santa Clara University', year: '2016' },
  { degree: 'BE, Electronics Engineering', school: 'University of Mumbai', year: '2014' },
];

export const skills = [
  { group: 'AI', items: 'Claude API, MCP, multi-agent systems, agent evals (seeded-error harnesses, LLM-as-judge), tool calling, structured outputs, prompt caching, model routing, Ollama, Claude Code, Codex' },
  { group: 'Languages', items: 'Python, Java (Spring), TypeScript/Node.js, Go, SQL, Ruby (Rails)' },
  { group: 'Cloud & DevOps', items: 'AWS (Security Guardian certified), OCI, GCP/GKE, Kubernetes, Docker, Terraform, CI/CD' },
];

// Headline numbers shown on the home page, biggest impact first. All from the public resume.
export const highlights = [
  { stat: '$2.5M / yr', label: 'saved re-architecting AWS phone PIN verification in-house, with zero rollbacks', where: 'Amazon' },
  { stat: '+40%', label: 'conversion on AWS account sign-up after moving it off a legacy backend, with 55% lower latency', where: 'Amazon' },
  { stat: '100+ engineers', label: 'use the LLM ops agent I architected as the safe-ops standard; production incidents fell from 6 to 1', where: 'Oracle' },
  { stat: '120 → 25', label: 'high-severity tickets per week after a DevSecOps overhaul; deploy cycles 45 → 10 days', where: 'Amazon' },
  { stat: '3 weeks → 1', label: 'to finalize a store planogram, on a service that became the blueprint for hundreds of microservices', where: 'Amazon' },
  { stat: '−97%', label: 'P99 latency on OCI infrastructure APIs, and CI builds 70% faster', where: 'Oracle' },
];
