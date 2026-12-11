---
title: Second Read
summary: Multi-agent document reviewer that checks your facts against the web and shows its sources. One MCP tool.
order: 3
href: "https://shubhambanthia.com/second-read/"
tags: [Python, Multi-agent, MCP, Claude API, Evals]
coverSrc: /projects/second-read/demo.gif
coverFit: contain
coverAlt: A Second Read review running in a terminal in demo mode
links:
  - { label: Website, url: "https://shubhambanthia.com/second-read/" }
  - { label: Source, url: "https://github.com/sbanthia92/second-read" }
  - { label: PyPI, url: "https://pypi.org/project/second-read/" }
  - { label: Glama, url: "https://glama.ai/mcp/servers/sbanthia92/second-read" }
---
Second Read reviews a draft the way a careful editor would, and shows its sources. Give it an article, blog post or design doc and get one report:

- **Facts checked against the web**, with the page that backs every "this is wrong".
- **The strongest counter-case**, built by a devil's-advocate agent from retrieved sources.
- **Copy edits** that keep your voice.
- **Originality notes** on sentences that closely match text found online.

## How it works

Six agents run in parallel: claim extraction, fact-check, devil's advocate, copy edit, structure and originality. Each task goes to the right model (Haiku, Sonnet or Opus). Final verdicts come from fixed evidence rules in code, and every citation is checked against the page it was fetched from.

On a test set with planted errors, it caught **87% of factual errors, against 40% for a single-prompt baseline**, with 2% false alarms against 16%. Prompt caching and model tiering cut the model cost per review by 27%.

It runs on your machine as an MCP tool or from the command line, with your own Anthropic and Tavily keys. Nothing is sent to me. It is published on PyPI and the official MCP Registry, with over 600 downloads a month.
