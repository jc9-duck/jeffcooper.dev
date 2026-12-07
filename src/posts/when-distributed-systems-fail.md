---
title: "When Distributed Systems Fail"
date: 2025-11-20
tags: [cloud, architecture]
summary: "Why no vendor or platform is 100% resilient, and whether hyperscalers should slow change propagation to reduce blast radius."
canonical_url: https://www.linkedin.com/pulse/when-distributed-systems-fail-jeff-cooper--dj0qc
source: linkedin
---
![When Distributed Systems Fail](/img/when-distributed-systems-fail/hero.jpg)

Following my [Cloudflare](https://www.linkedin.com/company/cloudflare/) outage post on Tuesday, I saw some great comments and a few that wandered into fantasy land. Time to unpack a couple themes.

Let’s start with the “my platform would never go down” crowd. One person confidently said their product, their distributed cloud, would have avoided all of this. So I did the obvious thing and pulled up their status page. If the claim were even remotely true, I should have seen a flawless wall of green ✅. Instead, I saw the usual yellow / orange 🔶 and red ❌. Normal for any platform. Not evidence of mythical uptime 🦄.

Quick reminder: no product, no vendor, and no platform is 💯% resilient. Systems fail. Dependencies fail. The internet fails. Selling perfection is easy 🙄. Engineering it is impossible 😓.

Now to the better comments. Several people brought up the control plane, and THAT is the conversation worth having.

Modern cloud and edge platforms are built from two broad layers: the data plane and the control plane.

The data plane is the part most people never think about until it breaks. This is the actual machinery doing the work: compute, storage, network paths, caches, and proxies. In outages like Cloudflare’s this week or the AWS US East incident last month, the data plane was almost certainly fine. Servers were up. Traffic paths existed. Hardware was healthy. What broke was not the physical ability to serve requests, but the instructions being fed into the system.

That brings us to the control plane. The control plane is the brain 🧠: the APIs, console 📺, CLI 🧑‍💻, and the swarm of microservices that store, validate, and distribute configuration globally. It is not a single monolith, but it behaves like a shared dependency. When one microservice generates bad state, or one pipeline injects faulty data, the blast radius can be enormous.

Cloudflare is the perfect example. A change in their ClickHouse permissions rollout caused a query to produce duplicate rows. That doubled the size of a Bot Management 🤖 feature file. That file exceeded a hard limit in the proxy runtime. And because Cloudflare is designed for rapid global propagation 🏃, the malformed file raced across the fleet within minutes. When updates are good, this speed is a strength 😎. When the update is wrong, it becomes a global outage multiplier 🤕.

The [Amazon Web Services (AWS)](https://www.linkedin.com/company/amazon-web-services/) US East outage last month followed the same general pattern. A race condition inside an internal DNS automation component cascaded into dependent services. These systems are regionally and logically partitioned, but shared control paths can still create systemic pressure points when something goes sideways.

This is the unavoidable reality of hyperscale. For certain parts of the control plane, the design goal is rapid consistency. If Cloudflare needs to block a botnet pattern, they want every edge on the planet enforcing that rule quickly. If AWS needs to update internal DNS rules for a service, the whole region needs to converge fast. Speed is a feature. It is also how mistakes go global.

Tuesday was the downside of that model.

The lesson is not “build two fully independent control planes” because that is theoretically possible but rarely practical at this scale. The takeaway is simpler: the same architectures that give these platforms their performance, reach, and power also define their failure modes.

That tradeoff is not going away.

Curious where others land on this. Should hyperscalers slow down propagation to reduce blast radius, or is fast global consistency simply the cost of operating at this scale?

**#CloudSecurity** **#Architecture** **#Resilience** **#DistributedSystems**
