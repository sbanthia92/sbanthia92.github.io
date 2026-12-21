---
title: fpl-context-mcp
summary: MCP server that gives any AI agent live Fantasy Premier League data. No setup and no database.
order: 2
tags: [Python, MCP, FPL API, Open source]
cover: ../../assets/projects/fpl-context-mcp/fixtures.webp
coverAlt: Claude Code showing GW8 fixtures with difficulty ratings, fetched through fpl-context-mcp
status: Free and open source · MIT
headline: Live FPL data for any AI agent.
intro: One command gives Claude, Cursor, Copilot and other AI apps live Fantasy Premier League data. It reads the public FPL API directly, so there is no database, account or API key.
links:
  - { label: Set it up, url: "#setup" }
  - { label: Source, url: "https://github.com/sbanthia92/fpl-context-mcp" }
  - { label: PyPI, url: "https://pypi.org/project/fpl-context-mcp/" }
sections:
  - id: what
    title: What it does
    intro: Nine tools cover what an FPL manager asks about.
    tiles:
      - { title: Gameweeks and fixtures, text: "The current gameweek and deadline, fixtures with difficulty ratings, and a ranked fixture list for all 20 teams.", label: Ask it, quote: "Who has the best fixtures for the next six gameweeks?" }
      - { title: Players, text: "Search and rank by team, position, price, form or expected points, plus match history.", label: Ask it, quote: "Best midfielders under £8m by form?" }
      - { title: Managers, text: "Any manager's squad, captain, bench, bank and chips from their team ID. No login.", label: Ask it, quote: "What chips has team 123456 used?" }
      - { title: Availability, text: "Every player's current injury and suspension flags.", label: Ask it, quote: "Is Saka fit for this gameweek?" }
  - id: example
    title: See it answer
    intro: A real session in Claude Code, from gameweek 8.
    cols: 3
    tiles:
      - { title: Three forwards, text: "Asked for three forwards, it ranked players on expected points, fixture, form and ownership.", image: ../../assets/projects/fpl-context-mcp/picks.webp, alt: "Claude Code ranking Haaland, João Pedro and Calvert-Lewin" }
      - { title: Ready-made prompts, text: "captain_pick, transfer_plan and chip_timing show up as slash commands in apps that support them." }
      - { title: Honest about gaps, text: "FPL only gives season totals for past seasons. The tools say so rather than guess." }
  - id: setup
    title: Set it up
    intro: Pick where you'll use it. You need uv installed.
    tiles:
      - title: Claude Code
        badge: Easiest
        text: "Run this once:"
        code: ["claude mcp add fpl-context -- uvx fpl-context-mcp"]
        note: 'Then ask: "Who should I captain this week?"'
      - title: Claude Desktop, Cursor, Windsurf, Gemini CLI
        text: "Add this to the app's MCP config file, then restart it:"
        code:
          - |-
            {
              "mcpServers": {
                "fpl-context": {
                  "command": "uvx",
                  "args": ["fpl-context-mcp"]
                }
              }
            }
      - title: VS Code Copilot
        text: "Add this to .vscode/mcp.json:"
        code:
          - |-
            {
              "servers": {
                "fpl-context": {
                  "type": "stdio",
                  "command": "uvx",
                  "args": ["fpl-context-mcp"]
                }
              }
            }
      - title: Codex
        text: "Add this to ~/.codex/config.toml:"
        code:
          - |-
            [mcp_servers.fpl-context]
            command = "uvx"
            args = ["fpl-context-mcp"]
  - id: under-the-hood
    title: Under the hood
    intro: How it's built and how to host it.
    cols: 3
    tiles:
      - { title: Architecture, text: "The layers, how a request flows, and what is cached.", href: "https://github.com/sbanthia92/fpl-context-mcp/blob/main/docs/architecture.md" }
      - { title: Hosting guide, text: "Run it over HTTP for ChatGPT and other apps that only accept a URL.", href: "https://github.com/sbanthia92/fpl-context-mcp/blob/main/docs/hosting.md" }
      - { title: Tools reference, text: "All nine tools with their options and example questions.", href: "https://github.com/sbanthia92/fpl-context-mcp#mcp-tools-reference" }
---
