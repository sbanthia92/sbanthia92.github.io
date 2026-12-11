---
role: Software Development Engineer II · Tech Lead, AWS Vetting
company: Amazon
url: "https://www.amazon.com"
start: "2022-12"
end: "2026-02"
location: Seattle, WA
summary: Tech lead on DevSecOps, shared libraries and pre-production infrastructure for AWS hardware validation.
tags: [AWS, DevSecOps, IaC, Ruby on Rails, Security]
highlights:
  - Led a DevSecOps overhaul as an AWS Security Guardian-certified engineer (authN/authZ, API rate limiting, RBAC, better observability). High-severity tickets fell from 120 to 25 per week within six months, deployment cycles from 45 to 10 days, and security reviews got 50% faster, earning AWS compliance certification.
  - Started weekly DevOps reviews to find root causes and automation wins, and mentored junior engineers to build the fixes themselves, shifting the team from closing tickets to removing whole classes of them.
  - Built a pre-production environment across 12 teams, making the changes myself in teams that had no one free. It caught 9 critical issues before release; customer-impacting events fell from 8 to 2.
  - Pushed back on duplicating changes across two hardware-validation systems and architected a shared module library both now use, with a roadmap to merge them. This ended dual builds of about 4 changes a month.
  - Closed a critical security gap where production scripts ran as root in about a week instead of a months-long rollout, by scoping the fix to the three affected scripts instead of changing the shared environment.
  - Automated the workflow stop-and-restart needed at every version bump, with a log of active workflows and a check that each one recovered, removing a manual, error-prone step.
  - Drove org-wide adoption of an AI code review tool early on, with a live demo on our own code and weeks of office hours.
---
