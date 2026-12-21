---
title: Second Read
summary: Multi-agent document reviewer that checks your facts against the web and shows its sources. One MCP tool.
order: 3
href: "https://shubhambanthia.com/second-read/"
tags: [Python, Multi-agent, MCP, Claude API, Evals]
logo: ../../assets/projects/second-read/logo.svg
coverSrc: /projects/second-read/demo.gif
coverFit: contain
coverAlt: A Second Read review running in a terminal in demo mode
status: Free and open source · MIT
headline: A second read for your draft, with sources.
intro: Second Read reviews a draft the way a careful editor would, and shows its sources. Give it an article, blog post or design doc and get one report. It runs on your machine with your own API keys.
links:
  - { label: Set it up, url: "https://shubhambanthia.com/second-read/#setup" }
  - { label: Source, url: "https://github.com/sbanthia92/second-read" }
  - { label: PyPI, url: "https://pypi.org/project/second-read/" }
  - { label: Glama, url: "https://glama.ai/mcp/servers/sbanthia92/second-read" }
sections:
  - id: what
    title: What it does
    intro: Four reviewers, one report. Every finding below is copied from the sample report.
    tiles:
      - { title: Fact check, text: "Each claim is looked up on the web, and every \"this is wrong\" comes with the page that says so.", label: Factual error, quote: "In 2025 Mjällby won the Allsvenskan with 73 points, losing only once in thirty games.", example: "Suggestion: Mjällby won the 2025 Allsvenskan with 75 points, not 73." }
      - { title: Devil's advocate, text: "Builds the strongest argument against your piece from sources it retrieves.", label: Strength 4/5, quote: "“Mjällby's title was no fairy tale”", example: "The author gives no evidence for the contrary label, and the thesis rests on a later coach sacking that has nothing to do with how the title was won." }
      - { title: Copy edits, text: "Grammar and clarity fixes that keep your voice.", label: Polish, example: "“the sum of it's parts” → “the sum of its parts”" }
      - { title: Originality, text: "Flags sentences that closely match text found online.", label: Originality note, quote: "He will win who knows when to fight and when not to fight.", example: "The model also recognises it as Sun Tzu, The Art of War." }
  - id: under-the-hood
    title: Under the hood
    intro: How it's built and how well it works.
    cols: 3
    tiles:
      - { title: Architecture, text: "Six agents run in parallel, and final verdicts come from fixed evidence rules in code.", href: "https://github.com/sbanthia92/second-read/blob/main/docs/ARCHITECTURE.md" }
      - { title: How well it works, text: "It caught 87% of planted factual errors, against 40% for a single prompt.", href: "https://github.com/sbanthia92/second-read/blob/main/README.md#how-well-it-works" }
      - { title: Roadmap, text: "What comes next, roughly in priority order.", href: "https://github.com/sbanthia92/second-read/blob/main/docs/ROADMAP.md" }
---
