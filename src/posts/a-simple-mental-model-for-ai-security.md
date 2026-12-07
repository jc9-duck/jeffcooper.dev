---
title: "A Simple Mental Model for AI Security"
date: 2025-12-22
tags: [ai, security, cloud]
summary: "A simple model for AI security built on inventory, probes and guardrails, plus how to find the AI actually in use."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7408936795708506114
source: linkedin
---
I spent some more time this week brushing up on AI Security, and a simple mental model keeps popping up for me.

Inventory  
This might be giving a tool read access to your code repos, scanning cloud and SaaS for known AI services, or discovering shadow AI usage via logs and identity signals.

Probes  
This is the “red team” side. Prompt injection, insecure output handling, data leakage paths, and agent abuse are real attack surfaces now.

Guardrails  
Not “LLM firewalls.” Guardrails. They can be non-deterministic by nature, but they still matter: input and output filtering, DLP patterns, safe completion policies, explicit allow lists of actions for agents, and strong human-in-the-loop where the blast radius is high.

However, all three assume you actually know where AI is being used.  
A very simple use case that often slips through “posture” views alone is Grammarly.

Before #ChatGPT, there was Grammarly, doing one simple thing really well: improving writing. They made it easy too. A browser plugin, and you don’t need to be an admin to install it.

The catch is obvious. When Grammarly is active, the text you run through it is processed to generate suggestions, and that data is handled on their backend. If you include company secrets in what you are asking it to fix, you are potentially sending company secrets to a third party.

This is why tools like AI Security Posture Management are helpful, but I don’t see them as complete on their own. Posture tells you what you have, how it’s configured, and what it’s connected to.

You also need the runtime truth: what AI people are actually using day to day, what data is flowing, and what should be blocked or allowed in real time.  
This is where tying AI governance to a well-implemented Zero Trust and SSE stack starts to make a ton of sense. SSE explicitly bundles things like SWG and CASB, which are designed to discover and control SaaS usage and reduce shadow IT, not just “approved” apps.

No, it won’t literally see everything. There are always edge cases.  
But a well-architected Zero Trust environment should drive blind spots toward “rare exceptions” instead of “daily reality,” because you are making policy decisions at the point of access and egress, not at the point of assumption.

My current take: AI security needs two planes working together.  
Posture plane (AI-SPM): what AI you have and how it’s configured  
Traffic and policy plane (Zero Trust / SSE): what AI is actually being used and what data is actually moving  
Curious how others are closing the visibility gap right now. Are you getting your “AI usage truth” from SSE logs, CASB discovery, EDR, SSO app catalogs, or something else?
