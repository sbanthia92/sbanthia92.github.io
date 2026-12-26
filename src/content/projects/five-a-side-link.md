---
title: Five-a-Side Link
summary: Daily football puzzle. Link two famous players through two or three club teammates, then share your score.
order: 5
tags: [TypeScript, Vite, Wikidata, Cloudflare, Offline-first]
logo: ../../assets/projects/five-a-side-link/logo.svg
cover: ../../assets/projects/five-a-side-link/cover.png
coverAlt: "Five-a-Side Link logo, a 5 drawn as one link, with the line: link two footballers through two or three club teammates"
status: Free · No ads · No account
headline: Link two footballers in one daily puzzle.
intro: Everyone gets the same two players each day. Fill in two or three players between them, so that each one played for the same club, in the same season, as the one before.
links:
  - { label: Play today's puzzle, url: "https://fiveasidelink.com" }
  - { label: iPhone app on the App Store, url: "https://apps.apple.com/app/five-a-side-link/id6847486384" }
  - { label: Source, url: "https://github.com/sbanthia92/can-you-link-them" }
sections:
  - id: play
    title: How it plays
    intro: One match-up a day, from kick-off to full time.
    cols: 4
    tiles:
      - { title: Get the pair, text: "A new start and end player every day at midnight.", image: ../../assets/projects/five-a-side-link/start.webp, alt: "The front page with today's challenge: André Onana to Florian Wirtz" }
      - { title: Pick teammates, text: "Search about 12,000 players from the top five leagues.", image: ../../assets/projects/five-a-side-link/search.webp, alt: "Searching for Mbappé while filling the second slot" }
      - { title: One yellow card, text: "One wrong try is allowed. The second is a red card.", image: ../../assets/projects/five-a-side-link/yellow-card.webp, alt: "A yellow card pop-up showing which link was right and which were wrong" }
      - { title: Share your stars, text: "A clean win gets three stars. Find the shortest link too.", image: ../../assets/projects/five-a-side-link/solved.webp, alt: "The solved puzzle drawn on a pitch: Onana, Lukaku, Salah, Wirtz, with clubs and seasons" }
  - id: rules
    title: The rules
    intro: Every link is a sure yes or no.
    cols: 3
    tiles:
      - { title: What counts, text: "Two players who appeared for the same club in the same season, in the top five European leagues, from 2010-11 on." }
      - { title: What doesn't, text: "National teams and friendlies. Unsure pairs are settled before launch or left out." }
      - { title: Stars, text: "Three for a clean win. The hint costs one star and so does the yellow card." }
  - id: iphone
    title: On your iPhone
    intro: The same daily puzzle, with a few extras.
    cols: 3
    tiles:
      - { title: Home Screen widget, text: "See your streak and this week at a glance." }
      - { title: iCloud sync, text: "Your stats and streak are saved in your own iCloud." }
      - { title: Daily reminder, text: "An optional nudge at 9 AM." }
  - id: under-the-hood
    title: Under the hood
    intro: The whole game runs on your device.
    cols: 3
    tiles:
      - { title: No backend, text: "No accounts and no live AI. The game works offline after one visit, and your stats stay on your device or in your own iCloud." }
      - { title: Fresh data, text: "Squad lists are rebuilt every week, and a job checks that upcoming puzzles still work." }
      - { title: Build plan, text: "One shared TypeScript engine builds the teammate links and checks every answer.", href: "https://github.com/sbanthia92/can-you-link-them/blob/main/docs/plan.md" }
---
