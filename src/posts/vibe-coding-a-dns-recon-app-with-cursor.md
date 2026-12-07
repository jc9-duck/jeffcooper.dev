---
title: "Vibe-coding a DNS recon app with Cursor"
date: 2026-02-10
tags: [ai, security]
summary: "Building a DNS recon app with Cursor in hours, with tabular, graph and map views and an MCP server for natural-language control."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7427022433569665027
source: linkedin
---
## Posted 2026-02-10

*Originally posted 2026-02-10 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7427022433569665027)*

Wow. A few hours into using Cursor and I was already #vibecoding a DNS Dumpster-inspired personal app.

It runs DNS recon using an OWASP® Foundation library and gives me a clean tabular output, but I also wanted to see the same data as a relationship graph (Neo4j-ish vibes) and then plotted on a map so I could visualize the geographic layout of what’s exposed. I also wired in a lightweight MCP server so I can drive the whole thing with natural language, like: “Please run a DNS recon for domain example.com,” and have it kick off the workflow and return results in those views. And now that I’ve got the AI feature enabled, the MVP also generates an AI summary that helps interpret what the footprint suggests from a defender’s perspective.

A few thoughts on Cursor so far. It’s very developer-friendly. It’s not that other setups like VS Code with GitHub Copilot, or a ChatGPT/Claude plugin can’t do this, it’s that Cursor has baked it in really nicely. I’ve found the “mode” toggle to be surprisingly effective: Plan mode to think through a feature and spit out a clean Markdown design doc, Agent mode to build, and Debug mode when it doesn’t work as intended. My suspicion is they’ve tweaked the prompting under the hood to better tailor what you get back, and whatever they did, it’s packaged really well.

One caveat though: this is a greenfield project, and I’ve come to expect AI coding tools to do really well here. As I grow my use, I’ll be applying it to brownfield environments, where real-world complexity tends to be where the AI coders run into problems. That’s where I’ll be paying attention, because “works on a clean repo” and “works on Tuesday in prod” are not the same thing. I’ll keep you all updated with future posts as I learn where it shines and where it faceplants.

The bigger takeaway for me is the defender angle. We spend a lot of time thinking about what’s inside the perimeter, but DNS is outside by definition. If you’re an attacker, an org’s DNS footprint can be a surprisingly “chatty” clue trail. If you’re a defender, that same footprint is an opportunity to tighten things up, reduce unnecessary exposure, and make your external story a little less informative.

Note this is all public domain data. DNS is public and readable by anyone, and there are plenty of existing tools, services, and open-source libraries that do this already. So yes, it can be telling, but it’s completely ethical when you stay in the lane. I take the Peter Parker approach here. With great power comes great responsibility.

Curious how others think about this: what’s the first DNS “tell” you look for when you’re assessing an environment?

## Part 2 of my Cursor “vibe-coded” DNS_recon app journey

*Originally posted 2026-02-11 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7427465600676814848)*

I love DNS Dumpster, but I’ve always wished it went one or two steps further, especially for the folks who don’t live and breathe recon all day. Most people don’t realize how much you can learn about an organization from public DNS and IP information alone, without doing anything invasive or spy-movie-ish at all.

So I pointed my app at wikipedia as a test case. It enumerated DNS names and IPs, then rendered the footprint in a few different ways so it’s easier to reason about: a clean table, a relationship graph, and a geo layout.

From there, it does a light HTTP probe on hosts that respond and captures what they choose to disclose in headers, things like server type and sometimes version. When version data is exposed, it becomes straightforward to cross-reference lifecycle status (EOL) and known vulnerability history, and now that I’ve got the AI feature enabled, the MVP generates a summary that frames what the footprint suggests from a defender’s perspective and highlights the most obvious fix-first opportunities.

The takeaway is simple but a little humbling: your public footprint is a story you’re telling the internet, whether you mean to or not. DNS naming conventions can accidentally advertise what’s important (mail), what’s messy (test/dev), and what an attacker would probably prioritize first. Servers that respond can also disclose details that make reconnaissance dramatically easier. “Security by hiding banners” isn’t a strategy, but unnecessary disclosure is still an own-goal, and it’s one you can often reduce without breaking the world.

And none of this is novel. The bad guys already know how to do it. I’m highlighting it because defenders often underestimate how “loud” the outside of the environment can be, and because tightening public-facing hygiene and isolating non-production environments is one of those boring, high-leverage wins that actually moves the needle. All of this stays firmly in the ethical lane: public DNS, public endpoints, standard tooling, defensive intent. Peter Parker rules still apply.

For the defenders in the room, what’s the first DNS “tell” you look for when you’re assessing an environment?

Attached is a redacted output.
