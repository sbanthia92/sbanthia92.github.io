---
title: fpl-context-mcp
summary: MCP server that gives any AI agent live Fantasy Premier League data. No setup and no database.
order: 2
tags: [Python, MCP, FPL API, Open source]
cover: ../../assets/projects/fpl-context-mcp/fixtures.webp
coverAlt: Claude Code showing GW8 fixtures with difficulty ratings, fetched through fpl-context-mcp
gallery:
  - { src: ../../assets/projects/fpl-context-mcp/picks.webp, alt: Claude Code suggesting three forwards using fpl-context-mcp, caption: "Asked for three forwards, the agent queried the MCP server and ranked players on expected points, fixtures, form and ownership." }
links:
  - { label: Source, url: "https://github.com/sbanthia92/fpl-context-mcp" }
  - { label: PyPI, url: "https://pypi.org/project/fpl-context-mcp/" }
---
A standalone [Model Context Protocol](https://modelcontextprotocol.io) server. Run it with `uvx fpl-context-mcp`: it reads the public FPL API directly, so there is no database, account or API key. It works in Claude Desktop, Claude Code, Cursor, VS Code Copilot, Windsurf, Gemini CLI and Codex, and can be hosted over HTTP for URL-only clients like ChatGPT.

Nine tools cover what an FPL manager asks about:

- **Gameweeks and fixtures**: the current gameweek and deadline, fixtures with difficulty ratings, and a ranked fixture ticker for all 20 teams.
- **Players**: search and rank by team, position, price, form or expected points; match history; per-gameweek stats; and expected points built from underlying stats, minutes, availability and fixtures.
- **Managers**: any manager's squad, captain, bench, bank and chips from their team ID.
- **Availability**: every player's current injury and suspension flags.

It also ships three prompts (`captain_pick`, `transfer_plan`, `chip_timing`) that show up as slash commands in clients that support them. The tools are honest about FPL's data limits: past seasons are season totals only, and they say so rather than guess.
