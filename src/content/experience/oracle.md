---
role: Principal Member of Technical Staff
company: Oracle
url: "https://www.oracle.com"
start: "2026-02"
location: Seattle, WA
summary: AI agents and tooling for safer, faster cloud operations on OCI.
tags: [Python, Ollama, LLM agents, Codex, OCI]
highlights:
  - Architected an LLM ops agent that turns plain-English requests into SSH commands, running locally on Llama 3 (Ollama). A policy layer flags destructive commands for human approval in Slack and audit-logs every step. Adopted by 100+ engineers as the org's safe-ops standard, cutting production incidents from 6 to 1.
  - Built a Codex skill that runs OCI's AI architecture reviews end to end (launch, status, findings, resubmit) with SSO and safe recovery. Used by 50+ engineers (about 200 runs a day), saving up to 3 days per review.
  - Re-architected AI review launches to run asynchronously with background prep and safe retries, cutting latency from 75s to 0.5s (150×) and ending timeouts on about 70% of launches that could restart 4-hour workflows.
  - Optimized OCI's infrastructure management platform. Bulk fetches cut P99 API latency by up to 97% (a 100K-device request went from 17.4s to 0.85s), and parallelizing the critical path cut CI build time 70% (150 to 45 min), ending a rebase-and-rebuild loop that cost engineers 4-6 hours per merge.
---
