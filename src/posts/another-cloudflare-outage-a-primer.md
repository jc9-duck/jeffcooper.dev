---
title: "Another Cloudflare Outage: A Primer"
date: 2025-11-18
tags: [cloud, security, architecture]
summary: "A primer on what a CDN does, why a Cloudflare outage takes much of the internet down, and the cost of single-vendor dependency."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7396564312372305920
source: linkedin
---
Another day, another “the internet is down” moment.  
This time the culprit is Cloudflare. Again. Earlier this year it was their #DNS. Today it is their broader edge services. Different root cause, same theme: single vendor dependency.

For folks newer to tech, a quick primer on what is actually happening.

Cloudflare started life as a Content Deliver Network #CDN. Think of a CDN as a set of “edge” waystations positioned around the world. If your origin server is sitting in a data center in the Midwest, your users in Los Angeles, Miami, São Paulo, or Singapore should not have to traverse half the planet just to load your homepage. The public internet is like a giant choose-your-own-adventure highway system where every packet can pick its own route. Some take the interstate. Some wander rural roads. They arrive in random order and have to be reassembled. That flexibility makes the internet resilient, but it is not fast or predictable.

A CDN solves that. Users connect to the nearest edge location, hop onto the provider’s private high speed network, and ride a predictable, low latency path to your service. On top of that, CDNs cache frequently accessed content. Images, static files, and common API responses often never need to touch your origin server again. Less load, fewer hops, faster everything.

Over time, Cloudflare layered on DNS, security filtering, DDoS protection, zero trust access, and half a dozen other services. Useful, yes. But each new feature also adds one more dependency between you and your customers.

That is the real story of today’s outage. The majority of services affected (e.g. Zoom, X, ChatGPT) are fully online. They are humming along in their own environments. But Cloudflare sits in front of them, so if Cloudflare stumbles, those services become unreachable. It is the illusion of downtime without the systems actually being down.

And this keeps happening. Cloudflare DNS earlier this year. The major AWS us-east-1 meltdown last month. The pattern is becoming harder to ignore. For a network that was designed to be decentralized, the modern internet has concentrated itself into the hands of just a few giants (Amazon Web Services (AWS), Microsoft Azure, Google Cloud, Cloudflare). When one of them has an outage, it feels like large swaths of the Internet are affected.

I’d like to see less centralization. I’ve written before that true decentralization is harder, more expensive, and far more complex to operate. But when it’s done well, it delivers something the modern internet keeps proving we lack: real resilience without a single vendor chokepoint.

Curious what others think. Do we see this trend reversing, or is deeper centralization simply the cost of global performance and convenience?
