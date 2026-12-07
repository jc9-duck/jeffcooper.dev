---
title: "ChatGPT Citing Grokipedia"
date: 2026-01-27
tags: [ai]
summary: "Why AI citing low-trust sources like Grokipedia matters, and how provenance and source allowlists protect against AI learning from AI."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7421948701750800384
source: linkedin
---
This week, reporting found OpenAI #ChatGPT GPT-5.2 sometimes citing xAI’s #Grokipedia as a source in its responses.  
And that should make all of us pause.

Part 1: source control

There are sources I do not want in my provenance trail, period. Grokipedia is one of them. Not because every line is wrong, but because I do not trust the incentives, the governance model, or the editorial controls. If I would not cite it in my own work, I do not want my AI quietly laundering it into my output.

Part 2: the bigger problem (and it only grows over time)

We are building an internet where AI increasingly learns from AI, which learned from AI, which learned from who knows what.

In scholarship, provenance matters. Papers cite sources, sources cite sources, and when something is wrong, you can usually trace it back to primary sources and challenge it.

But AI content is often missing that provenance. So “AI slop” becomes fuel. A model generates something wrong. A human might spot it and discard it. Another model later ingests it and treats it like legitimate reference material.

That loop can happen in at least two places:

It can happen in training data over time, as the open web gets saturated with synthetic content.

It can happen in Retrieval Augmented Generation (RAG), when retrieval grabs plausible text that looks authoritative but has no meaningful lineage.

Minimum viable fix: label and filter

At a minimum, major models should clearly label AI-generated sources and let customers exclude them. Think “warning label,” not “trust me.”

Because if we lose provenance, we lose the ability to do real knowledge work. And we end up with confident nonsense stacked on top of confident nonsense.  
How are you thinking about source allowlists and provenance for AI in your org?

What would you block on day one?
