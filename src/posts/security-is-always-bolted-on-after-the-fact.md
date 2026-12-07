---
title: "Security Is Always Bolted On After the Fact"
date: 2026-04-08
tags: [security, ai]
summary: "Why security has been bolted on after the fact with Unix, the internet, mobile and cloud, and where agentic AI's unpaid security debt sits."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7447491186958819328
source: linkedin
---
In 25 years of security work I've watched the same movie play out with Unix, the internet, mobile, and cloud. AI is the next chapter. The plot doesn't change. Only the surface area does.

Yesterday's post touched on Peter Steinberger's comment about MCP servers and sparked a good debate around agent security. It got me thinking about a pattern I've seen my entire career.  
Security almost never ships with the technology.

Unix got there eventually. The permissions model, multi-user and group controls - foundational stuff today. But it evolved over time, not by design on day one.  
The internet is the starkest example. It wasn't built with identity or encryption in mind. The designers either didn't consider it or deprioritized it. Either way, we spent decades bolting it on. PKI. Digital signatures. Diffie-Hellman key exchange - a genuinely elegant solution that let two untrusted systems create a shared secret over a hostile network without ever meeting. Brilliant. Also an afterthought. The complexity we carry today in internet identity and encryption is the tax we pay for not building it in from the start.  
AI is following the same script.  
OpenAI released ChatGPT when it was good enough. Once they did, the race was on. Security has always been in tension with feature velocity, performance, simplicity, and cost. That tension doesn't change with AI - it just gets harder.

What does change is the surface area.  
Some of it maps to existing playbooks. Access controls, secrets management, audit logging - we know how to do these things. But some of it is genuinely new territory. Prompt injection isn't a buffer overflow. You don't exploit it with shellcode. You exploit it with words. Rendering attacks. Indirect prompt injection through documents an agent reads autonomously. These aren't variations on old threats. They're a different category.  
And then there's identity. Consider how many agents a person might run a few years from now. Is an action taken by your agent you? Your agent acting independently? Your agent acting on your behalf with your explicit authorization? That distinction matters enormously - legally, ethically, and technically. We don't have clean answers yet.  
We never do, until we're forced to find them.

The good news is we always get there. The bad news is we always pay for the delay.  
Where do you think agentic AI's biggest unpaid security debt is right now?

Opinions are my own.
