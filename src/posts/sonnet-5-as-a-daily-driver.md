---
title: "Sonnet 5 as a Daily Driver"
date: 2026-06-30
tags: [ai]
summary: "How I think about the Claude tiers, and why Sonnet 5 covers most daily use cases."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7477856564717043714
source: linkedin
---
Anthropic shipped #Sonnet 5 on June 30, and it is probably suitable as your daily driver.  
Sonnet sits in the middle tier of the active #Claude lineup, with Haiku below it and Opus above it. Here's how I think about each one, as someone who lives in this stack daily:

Haiku is the budget tier. Fast, cheap, good enough for personal projects and simple tasks where you don't need the model to think hard. My daughter joked that she needs to know if the game's on TV before deciding how crowded our favorite bar and grill will be, so I built a small web app for it. More running joke than serious project, and Haiku handles it without breaking a sweat.

Sonnet is the daily driver. For most knowledge work and most developer use cases, this is the model doing the actual job. Most of my own work starts here, including this post, drafted in Sonnet 5 with a second pass for editing and feedback. This release narrows the gap to the top tier in a way worth noting: on one coding benchmark, Sonnet 5 scored 63.2 percent against Opus 4.8's 69.2 percent, and on a knowledge work benchmark called GDPval-AA, Sonnet 5 actually edged past Opus 4.8, 1618 to 1615. That's a real jump from Sonnet 4.6.

Opus is for the heavy lifting. Complex, multi-step reasoning, the tasks where you want maximum accuracy and you're willing to pay for it. I hit a production issue recently that Sonnet couldn't fully root cause. Switched to Opus 4.8 at max thinking, and it found what Sonnet missed.

Above Opus sits a fourth tier, Mythos-class, which most of us will never touch directly. Mythos itself isn't public. Fable 5, the public-facing model in that tier, has been paused since June 12, 2026.

For the overwhelming majority of us, in the overwhelming majority of use cases, Sonnet 5 has us covered. Pick the tier that matches the task, not the one with the biggest number next to it.

Which tier are you actually running day to day, and does it match what you're using it for?

Opinions are my own.
