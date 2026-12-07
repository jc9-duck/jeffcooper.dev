---
title: "A Primer on Model Context Protocol (MCP) Servers"
date: 2025-12-09
tags: [ai]
summary: "Early thoughts on MCP security, connecting familiar Zero Trust identity patterns like delegation to this new protocol."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7403960427346653184
source: linkedin
---
Like many of you, I’ve been hearing a ton about Model Context Protocol #MCP servers lately.  
Podcasts, YouTube interviews, blog posts… and of course the meme making the rounds:  
“Hundreds of people building MCP servers, zero people using them.”  
That said, I recently had an opportunity to dig a little deeper - not to become an expert, but to connect what I already know with the parts I’m still trying to understand.  
A few thoughts I’m working through as I'm thinking on the security aspect ... this is more exploratory than declarative for now.

1. Identity delegation reminds me of X-Forwarded-For  
In networking, if you don’t explicitly pass the client IP forward, the upstream service only sees the proxy.  
It feels like MCP has the same risk:  
Unless the gateway is required to propagate the actual human principal, the MCP server only sees the gateway - not the user.  
That immediately raises questions about authorization, auditing, and accountability.

2. Should OAuth2/OIDC terminate before the MCP server?  
I’m still thinking about this one.  
My early instinct, based on API gateway patterns, is that MCP servers probably shouldn’t trust raw IdP tokens directly.  
Instead:  
The gateway handles OAuth2/OIDC, enforces policy, then issues a short-lived internal token carrying:

- the real user
- the calling client/agent
- the scopes for that action

This removes a ton of complexity - and inconsistency - from each MCP server implementation.  
Still learning here, but this pattern keeps showing up.

3. Logging feels like a future pain point  
If MCP adoption spreads across an enterprise, we could see dozens or hundreds of MCP servers.  
If each one logs differently, good luck correlating anything in the SIEM.  
Feels like we may need standard fields:

- user identity
- whether it was a human or an agent
- tool name
- target environment/resource
- gateway decisions
- correlation ID

Without that, reconstructing a full request lifecycle becomes a nightmare.

4. Human actions vs. agent actions must stay distinct  
As AI agents start performing actions on our behalf, logs and identity chains need to reflect both:  
“Jeff did X,” -  versus - “An agent acting on Jeff’s behalf did X.”  
That differentiation matters for forensics, compliance, and governance.

5. SaaS identity propagation raises new questions  
Some SaaS platforms support user-level delegation (token exchange, on-behalf-of flows).  
Some don’t.  
Should we encourage user-level delegation where possible and treat service accounts as exceptions?  
Not sure yet, but it feels aligned with least privilege and clearer auditing.

Closing thought  
I’m hoping things will slow down a bit here at the end of the year so I can lab out several of these concepts.  
When I do, I’ll share more.  
For now, I’m just connecting the dots between familiar Zero Trust identity patterns and this evolving world of MCP.  
Plenty more for me to learn — and I’d love to hear how others are approaching it.
