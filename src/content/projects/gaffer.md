---
title: The Gaffer
summary: AI analyst for Fantasy Premier League. Ask about your squad and get a clear verdict backed by live FPL data.
order: 1
tags: [Python, FastAPI, Claude tool use, MCP, PostgreSQL, React, AWS, Terraform]
links:
  - { label: Live site, url: "https://the-gaffer.io" }
  - { label: Source, url: "https://github.com/sbanthia92/Gaffer" }
cover: ../../assets/projects/gaffer/home.webp
coverAlt: The Gaffer landing page with a sample starting XI
gallery:
  - { src: ../../assets/projects/gaffer/answer.webp, alt: The Gaffer answering whether to captain Haaland or Isak, caption: "Every answer is a verdict, the data behind it, and the reasoning." }
  - { src: ../../assets/projects/gaffer/transfers.webp, alt: The Gaffer recommending two transfers, caption: "Transfer advice checks the rules too: like-for-like positions and the three-per-club limit." }
---
Ask anything about your FPL squad: captaincy, transfers, chips, rivals. You get a clear verdict backed by evidence, not a guess. Every answer draws on:

1. **Live data** through Claude tool use: your squad, player stats, fixtures and difficulty, standings, odds and price moves.
2. **Season stats** in PostgreSQL, queried through my own MCP server, [fpl-context-mcp](/projects/fpl-context-mcp), so Claude can answer "how has he done against this team this season?"
3. **Player news** from web search, used only for the players it gives a verdict on. Nothing is stored.

Some tools do the heavy lifting in code: a chip planner that ranks the best gameweeks for each chip, a mini-league tool that compares your team with your nearest rivals, and a price-change tracker based on transfer momentum.

Answers follow a verdict, data, reasoning structure, with full conversation history so follow-ups work. Sign in with Google to keep your chats and team on every device. Free users get 5 questions a day.

## Under the hood

FastAPI with SSE streaming, a multi-turn Claude tool-use loop with prompt caching, and a React and TypeScript front end. It runs on one EC2 instance behind nginx, set up with Terraform and deployed by GitHub Actions, with secrets in AWS Secrets Manager and logs and alarms in CloudWatch.

An eval suite sends 33 real questions through the full app against a frozen snapshot of FPL data and grades each answer in code, so I can tell when a change makes answers better or worse.
