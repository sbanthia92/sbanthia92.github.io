---
title: The Gaffer
summary: AI analyst for Fantasy Premier League. Ask about your squad and get a clear verdict backed by live FPL data.
order: 1
tags: [Python, FastAPI, Claude tool use, MCP, PostgreSQL, React, AWS, Terraform]
logo: ../../assets/projects/gaffer/logo.png
cover: ../../assets/projects/gaffer/home.webp
coverAlt: The Gaffer home page with a sample starting XI
status: Free · 5 questions a day
headline: Ask about your FPL squad. Get a verdict.
intro: Captaincy, transfers, chips, rivals. The Gaffer looks up live Fantasy Premier League data and answers with a clear verdict, the numbers behind it and the reasoning.
links:
  - { label: Try it, url: "https://the-gaffer.io" }
  - { label: Source, url: "https://github.com/sbanthia92/Gaffer" }
sections:
  - id: what
    title: What it does
    intro: Every answer is a verdict, the data and the reasoning. These are the example answers from its home page, with figures from gameweek 10.
    tiles:
      - { title: Captain picks, text: "Compares your options on points, underlying numbers and the next fixture.", image: ../../assets/projects/gaffer/answer.webp, alt: "The Gaffer choosing Haaland over Isak as captain, with the data and reasoning" }
      - { title: Transfers, text: "Suggests who to bring in, and reminds you of the three-per-club limit.", image: ../../assets/projects/gaffer/transfers.webp, alt: "The Gaffer recommending two transfers" }
      - { title: Injuries and player news, text: "FPL's own flags, plus a web search for the players it gives a verdict on.", image: ../../assets/projects/gaffer/news.webp, alt: "The Gaffer warning that Saka is injured" }
      - title: Planning tools
        text: The heavy lifting is done in code, not guessed by the model.
        items:
          - "Transfer planner: who to buy and sell over the next few gameweeks, and whether a points hit is worth it."
          - "Chip planner: ranks the gameweeks left for each chip."
          - "Mini-league rivals: shared captains, differentials and the points gap."
          - "Price-change watch: the most transferred players since the deadline."
          - "Expected points for the next gameweek."
  - id: how
    title: How it works
    intro: Three sources feed every answer.
    cols: 3
    tiles:
      - { title: Live data, text: "Claude calls tools for your squad, player stats, fixtures and standings." }
      - { title: Season stats, text: "Stored in PostgreSQL and queried through my own MCP server, fpl-context-mcp." }
      - { title: Player news, text: "Found by web search at the moment you ask. Nothing is stored." }
  - id: under-the-hood
    title: Under the hood
    intro: How it's built and how I check it.
    cols: 3
    tiles:
      - { title: Architecture, text: "FastAPI with streaming answers, a multi-turn Claude tool loop with prompt caching, and a React front end.", href: "https://github.com/sbanthia92/Gaffer/blob/main/docs/ARCHITECTURE.md" }
      - { title: Answer checks, text: "Real questions run through the full app against frozen FPL data and are graded in code, so I can tell if a change makes answers worse.", href: "https://github.com/sbanthia92/Gaffer/blob/main/eval/README.md" }
      - { title: Infrastructure, text: "One EC2 instance behind nginx, set up with Terraform and deployed by GitHub Actions.", href: "https://github.com/sbanthia92/Gaffer/tree/main/terraform" }
---
