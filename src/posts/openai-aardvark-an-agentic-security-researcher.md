---
title: "OpenAI Aardvark: An Agentic Security Researcher"
date: 2025-11-04
tags: [ai, security]
summary: "What OpenAI's Aardvark, an agentic security researcher, could mean for AppSec teams, and why humans must still apply judgment and accountability."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7391491133794746369
source: linkedin
---
## OpenAI drops something big: “Aardvark.”

*Originally posted 2025-11-04 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7391491133794746369)*

It’s a new agentic security researcher powered by #GPT-5 - now in private beta.  
This could be a serious game-changer for developers and AppSec teams drowning in the endless maze of open-source vulnerabilities, CVEs, and dependency sprawl.  
Folks like Daniel Miessler 🛡️ have long argued for this kind of agentic AI — where a small security team could essentially command an army of AI researchers tackling security challenges in parallel. Aardvark seems like a promising step in that direction.  
It can integrate directly into code pipelines, monitor commits, identify vulnerabilities using LLM-based reasoning (much like a human analyst), and even use OpenAI Codex to suggest or code fixes - submitting them as Pull Requests for review.  
That said… I do have near-term concerns.  
Even with GPT-5-level intelligence, these tools still struggle in brownfield systems — environments full of legacy code, technical debt, and complex interdependencies that defy clean logic.  
I’ve seen firsthand (using OpenAI, Claude, and Amazon Q) that while these tools can sound confident, they often don’t grasp the full context - and will make changes their human counterpart never would. Without rigorous review, that’s a recipe for outages and rollback chaos.  
So here’s the near-term tension:  
Until agents can truly understand a brownfield environment - the architecture, dependencies, constraints, and documentation - tools like Aardvark will remain incredibly promising, but incomplete.  
Still, the direction is clear:  
Security work is shifting from human-only to human-plus-agent - and that’s going to redefine how small teams defend big systems.  
What do you think - are we ready to trust AI agents with code-level fixes yet?

(diagram from the OpenAI Aardvark announcement - link to article below)

## Following up on yesterday’s post about OpenAI’s Aardvark

*Originally posted 2025-11-05 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7391866733080330242)*

Yesterday, I wrote about Aardvark - OpenAI’s new agentic security researcher focused on scanning code repos and remediating vulnerabilities.  
I also raised a key concern: the challenge of brownfield environments - systems that have evolved over years (or decades), full of dependencies, integrations, and constraints.  
Let’s unpack that a bit more.  
In practice, product teams can’t think about vulnerabilities in isolation. Every change touches an ecosystem:

- The architecture, design, and implementation of the system.
- The connected identity systems and API integrations.
- The regulatory context - PCI, GDPR, SOX, etc.

To truly add holistic value, AI agents need awareness of all these dimensions. That means ingesting not just code, but telemetry:  
Control plane logs (AWS CloudTrail, GCP Audit Logs)  
Data plane logs (VPC Flow, API Gateway, Load Balancer, Kubernetes, VM logs)  
Even context from integrated systems  
We have partial glimpses of this today: Wiz can map data flows based on identity and network analysis; FireMon can observe actual network paths; host agents such as SentinelOne or CrowdStrike detect heuristics and behavior. But none of these systems yet offer a unified, fully autonomous understanding of a complex production environment.  
That’s why—at least for now—AI tools remain powerful assistants, not autonomous operators.  
They can accelerate triage and even propose fixes, but humans must still apply judgment, context, and accountability.  
The lesson hasn’t changed, even in the GPT-5 era:  
AI can help you think faster, but it can’t think for you.
