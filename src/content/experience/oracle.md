---
role: Principal Member of Technical Staff
company: Oracle
url: "https://www.oracle.com"
start: "2026-02"
location: Seattle, WA
summary: AI agents and tooling for safer, faster cloud operations on OCI.
tags: [Python, Ollama, LLM agents, Codex, OCI]
highlights:
  - Architected an LLM ops agent that turns plain-English requests into SSH commands, running locally on Llama 3 (Ollama) so sensitive infrastructure data never leaves the network. A policy layer flags destructive commands for human approval in Slack and audit-logs every step. Adopted by 100+ engineers as the org's safe-ops standard, cutting production incidents from 6 to 1.
  - Built a Codex skill that runs OCI's AI architecture reviews end to end (launch, status, findings, resubmit) with SSO, input checks and safe recovery, backed by 73 automated tests. Used by 50+ engineers (about 200 runs a day), saving up to 3 days per review.
  - Re-architected AI review launches to save and queue each request before replying, with document prep moved to the background and safe retries. Launch latency fell by over 99% (150× faster), ending gateway timeouts on about 70% of launches that could restart 4-hour workflows.
  - Cut P99 latency on OCI's infrastructure management platform by 97% for device selection, 86% for rack discovery and 70% for hardware handover, using bulk fetches, lighter list queries and request-level caching, rolled out behind feature flags.
  - Cut CI build time by 70% without dropping a single test, by profiling the critical path, adding a prebuilt test database and running the largest test shard in parallel. This ended a rebase-and-rebuild loop that cost engineers 4-6 hours per merge.
---
