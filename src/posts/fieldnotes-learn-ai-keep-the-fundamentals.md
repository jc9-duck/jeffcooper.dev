---
title: "Fieldnotes: Learn AI, Keep the Fundamentals"
date: 2026-12-01
tags: [ai, learning]
summary: "Why learning AI doesn't mean skipping Linux, networking and security, which matter more as agents connect to data and APIs."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7533543125500284929
source: linkedin
---
The meme is everywhere: someone stretches from the bottom of the staircase to the top. Learn AI, skip the steps. Learning AI is good advice. Skipping the steps is not.

The steps are Linux, networking, and security. My work is showing me they matter more now, not less.

We have moved past opening a browser and starting a chat. The agent now has to connect to multiple data sources, do things, and call APIs. That means identity, network connectivity, and controls like host and OS sandboxing and ingress and egress filtering.

Take where frontier labs are heading: ephemeral, cloud-hosted container workloads that can run for days. The hard question is no longer just how the user reaches the workload. It is how the workload reaches your stuff. Code repos, documentation, SaaS apps.

GPUs are expensive, so the goal is to keep them busy. That comes back to containers, sandboxing, and Kubernetes, all built on Linux.

Then consider self-hosted or hybrid. How does the harness route "What's our latest sales forecast?" to internal resources, while "What's the weather like in Maui?" goes out through web fetch to an outside provider? The model will make its best guess. Identity, network, and policy decide whether that guess is allowed to land.

That is networking. How do you securely reach internal endpoints? How do you reach external ones? Often that means cloud-to-cloud private connectivity across a provider's backbone, avoiding the public internet.

Now add orchestration: multi-agent workloads, agents handing work to each other. You could always build that with smart prompting. Now the tooling makes it easy enough for a casual business user, and some of it may happen in the background without their knowledge.  
So does every agent get the same profile and security boundary? Least privilege says no. The sales forecast agent needs an internal identity and access to internal data. The Maui agent needs no internal identity at all, and just enough network access to reach a web fetch tool.

Let them share one profile and the agent reading the open web is holding the keys to your sales data.

Least privilege is the goal, but all of it is still emerging. Legacy IAM and network constructs do not map cleanly onto agents, and sandboxing and policy tooling is early, some of it pre-1.0. Teams are applying legacy constructs, defining requirements, and building new ones all at once.

To the end user, AI is getting simpler and more powerful. Underneath, it is getting far harder to implement securely. AI can help with the details, but you need to understand how it works to know when it is wrong. And unless you are in a greenfield environment, you are implementing in brownfield: legacy systems and tech debt.

Learn AI. Learn Linux, networking, and security too.

In your shop, does each agent get its own identity and boundary, or do they all share one?  
Opinions are my own.
