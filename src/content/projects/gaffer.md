---
title: The Gaffer
summary: AI analyst for Fantasy Premier League. The website has shut down, and its planners live on in fpl-context-mcp.
order: 5
tags: [Python, FastAPI, Claude tool use, MCP, PostgreSQL, React, AWS, Terraform]
logo: ../../assets/projects/gaffer/logo.png
cover: ../../assets/projects/gaffer/home.webp
coverAlt: The Gaffer home page before it closed, with a sample starting XI
status: Shut down · January 2027
headline: The website has closed. Its best parts live on.
intro: The Gaffer was an AI analyst for Fantasy Premier League. You can now ask the same questions in ChatGPT, Claude or another AI app with fpl-context-mcp, my free add-on that gives them live FPL data.
links:
  - { label: Use fpl-context-mcp, url: "/projects/fpl-context-mcp" }
  - { label: Source, url: "https://github.com/sbanthia92/Gaffer" }
sections:
  - id: next
    title: Where to go now
    intro: fpl-context-mcp is free, and it has The Gaffer's planners built in.
    cols: 3
    tiles:
      - { title: Transfer planner, text: "Who to buy and sell over the next few gameweeks, and whether a points hit is worth it.", href: "/projects/fpl-context-mcp#planners" }
      - { title: Chip planner, text: "The best gameweeks left for your Triple Captain, Bench Boost and Free Hit.", href: "/projects/fpl-context-mcp#planners" }
      - { title: Mini-league rivals, text: "Your squad against your nearest rivals: captains, differentials and the points gap.", href: "/projects/fpl-context-mcp#planners" }
  - id: what
    title: What it did
    intro: Every answer was a verdict, the data and the reasoning. These are the example answers from its home page, with figures from gameweek 10.
    tiles:
      - { title: Captain picks, text: "Compared your options on points, underlying numbers and the next fixture.", image: ../../assets/projects/gaffer/answer.webp, alt: "The Gaffer choosing Haaland over Isak as captain, with the data and reasoning" }
      - { title: Transfers, text: "Suggested who to bring in, and reminded you of the three-per-club limit.", image: ../../assets/projects/gaffer/transfers.webp, alt: "The Gaffer recommending two transfers" }
      - { title: Injuries and player news, text: "FPL's own flags, plus a web search for the players it gave a verdict on.", image: ../../assets/projects/gaffer/news.webp, alt: "The Gaffer warning that Saka is injured" }
      - title: Planning tools
        text: The heavy lifting was done in code, not guessed by the model.
        items:
          - "Transfer planner: who to buy and sell over the next few gameweeks, and whether a points hit is worth it."
          - "Chip planner: ranks the gameweeks left for each chip."
          - "Mini-league rivals: shared captains, differentials and the points gap."
          - "Price-change watch: the most transferred players since the deadline."
          - "Expected points for the next gameweek."
  - id: how
    title: How it worked
    intro: Three sources fed every answer.
    cols: 3
    tiles:
      - { title: Live data, text: "Claude called tools for your squad, player stats, fixtures and standings." }
      - { title: Season stats, text: "Stored in PostgreSQL and queried through my own MCP server, fpl-context-mcp." }
      - { title: Player news, text: "Found by web search at the moment you asked. Nothing was stored." }
  - id: under-the-hood
    title: Under the hood
    intro: How it was built and how I checked it. The code is still public.
    cols: 3
    tiles:
      - { title: Architecture, text: "FastAPI with streaming answers, a multi-turn Claude tool loop with prompt caching, and a React front end.", href: "https://github.com/sbanthia92/Gaffer/blob/main/docs/ARCHITECTURE.md" }
      - { title: Answer checks, text: "Real questions ran through the full app against frozen FPL data and were graded in code, so I could tell if a change made answers worse.", href: "https://github.com/sbanthia92/Gaffer/blob/main/eval/README.md" }
      - { title: Infrastructure, text: "One EC2 instance behind nginx, set up with Terraform and deployed by GitHub Actions.", href: "https://github.com/sbanthia92/Gaffer/tree/main/terraform" }
---
