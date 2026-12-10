---
title: Why Do People Live Here?
summary: Automated X pipeline that researches obscure remote settlements and posts a daily explainer.
order: 4
tags: [Python, LLM pipeline, PostgreSQL, X API]
cover: ../../assets/projects/why-do-people-live-here/banner.png
coverFit: contain
coverAlt: Why Do People Live Here? banner
gallery:
  - { src: ../../assets/projects/why-do-people-live-here/post-thread-start.jpg, alt: "A Why Do People Live Here thread on X about Neutral Moresnet with a map card", caption: "Post 1 carries the map card; the thread continues with the story." }
  - { src: ../../assets/projects/why-do-people-live-here/post-thread-replies.jpg, alt: "Later posts in the Neutral Moresnet thread", caption: "Posts 3 and 4, ending with the source reply." }
links:
  - { label: Follow on X, url: "https://x.com/WhyLiveHereX" }
  - { label: Source, url: "https://github.com/sbanthia92/why-do-people-live-here" }
---
Each post is grounded in source-verified facts, passed through two yes/no editorial gates, and rotated across regions and settlement categories to keep the feed varied.

1. **Candidate selection** from Wikipedia categories and hand-picked lists, with a cheap structural filter before any LLM call.
2. **Research**: the full article plus concurrent web searches become a brief where every claim is tagged with its sources.
3. **Assessment**: an editor step asks whether the answer has an independent source and whether there is a real story.
4. **Generation** with a code-level length check and a separate fact check; failing drafts are sent back up to twice.
5. **Publishing** to X with a map card, up to three public-domain photos of the place (each checked by a small model), and a source reply.
