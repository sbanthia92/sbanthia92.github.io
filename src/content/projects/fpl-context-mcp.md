---
title: fpl-context-mcp
summary: MCP server that gives any AI agent live Fantasy Premier League data, and plans your transfers and chips. No database or account.
order: 1
tags: [Python, MCP, FPL API, Open source]
cover: ../../assets/projects/fpl-context-mcp/fixtures.webp
coverAlt: Claude Code showing GW8 fixtures with difficulty ratings, fetched through fpl-context-mcp
status: Free and open source · MIT
headline: Live FPL data and planners for any AI agent.
intro: One command gives Claude, ChatGPT, Cursor, Copilot and other AI apps live Fantasy Premier League data. It also plans your transfers and chips, and compares you with your mini-league rivals. It reads the public FPL API directly, so there is no database, account or API key.
links:
  - { label: Set it up, url: "#setup" }
  - { label: Source, url: "https://github.com/sbanthia92/fpl-context-mcp" }
  - { label: PyPI, url: "https://pypi.org/project/fpl-context-mcp/" }
sections:
  - id: what
    title: What it does
    intro: Fifteen tools cover what an FPL manager asks about.
    tiles:
      - { title: Gameweeks and fixtures, text: "The current gameweek and deadline, fixtures with difficulty ratings, and a ranked fixture list for all 20 teams.", label: Ask it, quote: "Who has the best fixtures for the next six gameweeks?" }
      - { title: Players, text: "Search and rank by team, position, price, form or expected points, plus match history.", label: Ask it, quote: "Best midfielders under £8m by form?" }
      - { title: Managers, text: "Any manager's squad, captain, bench, bank and the chips they have left, from their team ID. No login.", label: Ask it, quote: "What chips has team 123456 got left?" }
      - { title: Availability, text: "Every player's current injury and suspension flags.", label: Ask it, quote: "Is Saka fit for this gameweek?" }
      - { title: Mini-leagues, text: "League tables with rank, movement and points behind the leader. Classic leagues only.", label: Ask it, quote: "My team ID is 123456. How are my mini-leagues looking?" }
      - { title: Prices and set pieces, text: "Who is about to rise or fall, from FPL's own predictor, and who takes penalties, free kicks and corners.", label: Ask it, quote: "Is anyone in my squad about to drop in price?" }
  - id: planners
    title: Plan ahead
    intro: The planners from The Gaffer, my FPL website that has now closed. The maths is done in code, not guessed by the model.
    cols: 3
    tiles:
      - { title: Transfer planner, badge: New, text: "Who to sell and buy over the next 2 to 8 gameweeks, when to save a transfer, and whether a -4 is worth it.", label: Ask it, quote: "My team ID is 123456 and I have 2 free transfers. Plan my next 5 gameweeks." }
      - { title: Chip planner, badge: New, text: "The best gameweeks for each Triple Captain, Bench Boost and Free Hit you have left, with a warning before one expires.", label: Ask it, quote: "When should I play my Bench Boost?" }
      - { title: Rival analysis, badge: New, text: "Your squad against your nearest mini-league rivals: points gap, captains, chips and the players only one of you has.", label: Ask it, quote: "Who do my rivals have that I don't?" }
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
      - title: Claude Desktop, Cursor, Devin Desktop, Gemini CLI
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
      - title: ChatGPT desktop app and Codex
        text: "In ChatGPT, open Settings, MCP servers, Add server. Choose STDIO, with the command uvx and the argument fpl-context-mcp. Or add this to ~/.codex/config.toml, which both apps share:"
        code:
          - |-
            [mcp_servers.fpl-context]
            command = "uvx"
            args = ["fpl-context-mcp"]
        note: "Run uvx fpl-context-mcp --check in a terminal first, so the download doesn't slow down the app's start."
      - title: VS Code Copilot
        text: "Add this to ~/.copilot/mcp-config.json:"
        code:
          - |-
            {
              "mcpServers": {
                "fpl-context": {
                  "type": "stdio",
                  "command": "uvx",
                  "args": ["fpl-context-mcp"],
                  "tools": ["*"]
                }
              }
            }
  - id: under-the-hood
    title: Under the hood
    intro: How it's built and how to host it.
    cols: 3
    tiles:
      - { title: Architecture, text: "The layers, how a request flows, and what is cached.", href: "https://github.com/sbanthia92/fpl-context-mcp/blob/main/docs/architecture.md" }
      - { title: Hosting guide, text: "Run it over HTTP for ChatGPT on the web and other apps that only accept a URL.", href: "https://github.com/sbanthia92/fpl-context-mcp/blob/main/docs/hosting.md" }
      - { title: Tools reference, text: "All fifteen tools with their options and example questions.", href: "https://github.com/sbanthia92/fpl-context-mcp#mcp-tools-reference" }
---
