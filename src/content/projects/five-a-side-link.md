---
title: Five-a-Side Link
summary: Daily football puzzle. Link two famous players through three club teammates, then share your score.
order: 5
tags: [TypeScript, Vite, Wikidata, Cloudflare, Offline-first]
cover: ../../assets/projects/five-a-side-link/solved.jpg
coverFit: contain
coverAlt: A solved Five-a-Side Link puzzle linking Emmanuel Adebayor to Arda Güler through Real Madrid teammates
gallery:
  - { src: ../../assets/projects/five-a-side-link/puzzle.jpg, alt: "A new Five-a-Side Link puzzle with three empty player slots between Emmanuel Adebayor and Arda Güler", caption: "Fill the three slots between the start and end players." }
  - { src: ../../assets/projects/five-a-side-link/solved.jpg, alt: "The solved puzzle with each link showing its club and season, and three stars", caption: "Each link shows the club and season that connects the two players." }
links:
  - { label: Play, url: "https://fiveasidelink.com" }
  - { label: Source, url: "https://github.com/sbanthia92/can-you-link-them" }
---
A free, ad-free daily football puzzle in the spirit of Wordle. Everyone gets the same two players each day. Fill in the three players between them so that each one played for the same club, in the same season, as the one before.

- **One puzzle a day**, the same for everyone, with a share card for the group chat.
- **One hint and one lifeline.** A first-try win with no help gets three stars.
- **Search over about 12,000 players**, so the search box never gives the answer away.

## How it works

The game runs fully on the device: no backend, no accounts and no live AI. A shared TypeScript engine builds the teammate links from a small data pack (who appeared for each club in each season, top five leagues since 2010-11) and checks every link on submit.

The data pack is built offline from Wikidata and season player lists. A weekly job refreshes it and checks that upcoming puzzles still work, and the game picks up the new pack in the background. Every link is a sure yes or no; unsure pairs are settled before launch or left out. The web app ships first, with an iOS app planned on the same engine.
