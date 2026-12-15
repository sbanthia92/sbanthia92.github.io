---
role: Principal Member of Technical Staff
company: Oracle
url: "https://www.oracle.com"
start: "2026-02"
summary: AI agents and tooling for safer, faster cloud operations on OCI.
tags: [Python, Ollama, LLM agents, Codex, OCI]
highlights:
  - Architected an LLM ops agent that turns plain-English requests into safe operations commands. It runs on a local model so data stays inside the network, and risky commands need human approval, with every step logged. Adopted by 100+ engineers as the org's safe-ops standard, cutting production incidents by over 80%.
  - Built a Codex skill that automates AI architecture reviews end to end, with input checks and safe recovery, backed by 73 automated tests. Used daily across the org, saving up to 3 days per review.
  - Re-architected AI review launches to queue each request and reply right away, with document prep in the background and safe retries. Launch latency fell by over 99% (150× faster), ending gateway timeouts that could restart long-running workflows.
  - Cut P99 latency on core infrastructure APIs by up to 97% using bulk fetches, lighter list queries and request-level caching, rolled out behind feature flags.
  - Cut CI build time by 70% without dropping a single test, by profiling the critical path, adding a prebuilt test database and running the largest test shard in parallel.
---
