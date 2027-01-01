---
title: Why Do People Live Here?
summary: Automated X account that finds one place a day that seems impossible to live in, and explains why people stay.
order: 3
tags: [Python, LLM pipeline, PostgreSQL, X API]
logo: ../../assets/projects/why-do-people-live-here/logo.png
cover: ../../assets/projects/why-do-people-live-here/banner.png
coverFit: contain
coverAlt: "Why do people live here? banner: a dark world map with a dot for every place on the list"
status: A new place every day on X
headline: One impossible place a day, and why people stay.
intro: An automated X account that finds places that seem impossible to live in, researches why people stay, checks the facts and posts the story with a map.
links:
  - { label: Follow on X, url: "https://x.com/WhyLiveHereX" }
  - { label: Source, url: "https://github.com/sbanthia92/why-do-people-live-here" }
sections:
  - id: posts
    title: A post, up close
    intro: Yakutat, Alaska, posted December 21, 2026. The satellite view is from the Ushant, France post on December 26.
    cols: 3
    tiles:
      - { title: The story, text: "A hook, a couple of figures, the history and a question.", image: ../../assets/projects/why-do-people-live-here/post-yakutat.webp, alt: "The Yakutat post on X: no road reaches it, yet it's called the world's smallest community with daily jet service" }
      - { title: The photos, text: "Up to three photos of the place, when free ones exist.", image: ../../assets/projects/why-do-people-live-here/photo-yakutat.webp, alt: "A glacier meeting the sea below snowy mountains, one of the photos on the Yakutat post" }
      - { title: The satellite view, text: "When a place looks striking from space, the post opens with a Sentinel-2 satellite picture.", image: ../../assets/projects/why-do-people-live-here/post-ushant-satellite.webp, alt: "Satellite picture of Ushant, a jagged green and brown island ringed by white surf in dark blue sea, with a short runway near its eastern end" }
  - id: more-posts
    title: More posts
    intro: Opening lines, copied word for word from the account.
    tiles:
      - { title: Palmerston Island, quote: "Palmerston Island, a coral atoll in the Cook Islands with no airport, no shop and no safe entry for large ships.", href: "https://x.com/WhyLiveHereX/status/2133338717410750593" }
      - { title: "Supai, Arizona", quote: "Supai, Arizona, sits on the floor of the Grand Canyon, 8 miles from the nearest road. Its mail still arrives by mule.", href: "https://x.com/WhyLiveHereX/status/2132277814879457480" }
  - id: maps
    title: The map cards
    intro: Every card is drawn in code from public-domain map data.
    tiles:
      - { title: How far from anywhere, text: "Distance rings, the nearest major city and the place's own country shaded.", image: ../../assets/projects/why-do-people-live-here/map-yakutat.webp, alt: "Map card for Yakutat, Alaska, 1,560 km from Vancouver" }
      - { title: What makes it odd, text: "Places cut off by a border get a close-up in the corner and a short label.", image: ../../assets/projects/why-do-people-live-here/map-cabinda.webp, alt: "Map card for Cabinda Province, cut off from Angola by a strip of DR Congo" }
  - id: how
    title: How it works
    intro: Four steps from a list of places to a post.
    tiles:
      - { title: Pick, text: "Places come from Wikipedia categories and hand-picked lists, rotated so that regions and story types vary." }
      - { title: Research, text: "The full article plus three web searches become a brief where every claim is tagged with its sources." }
      - { title: Judge, text: "An editor step asks two yes/no questions: is the answer backed by an independent source, and is there a real story?" }
      - { title: Write and check, text: "Each draft gets a length check in code and a separate fact check. A draft that fails is rewritten up to twice, then dropped." }
  - id: under-the-hood
    title: Under the hood
    intro: How it's built.
    cols: 3
    tiles:
      - { title: Architecture, text: "The parts, the data model and the trade-offs behind each decision.", href: "https://github.com/sbanthia92/why-do-people-live-here/blob/main/docs/ARCHITECTURE.md" }
      - { title: Safe photos only, text: "Posts can add up to three photos. Only public-domain or CC0 files pass, and never one with a recognisable person." }
      - { title: No server to run, text: "GitHub Actions runs it daily, and its memory is a set of files on a branch." }
---
