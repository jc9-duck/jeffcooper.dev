---
title: "Who Is Responsible for AI Agents?"
date: 2026-02-07
tags: [ai]
summary: "How liability works in the physical world, why AI agents with tools and permissions blur it, and the case for PKI and verifiable delegation for agents."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7425908776517640192
source: linkedin
---
In the physical world, we know how liability works.  
If my kid throws a rock and breaks a neighbor’s window, that’s on me.  
If my dog bites your kid, that’s on me.  
If a car crashes, we argue driver negligence versus manufacturer defect. (Self-driving cars are stretching this, but laws are catching up.)  
Now swap the steering wheel for an AI agent with tools and permissions.  
And over the last couple weeks, we’ve had some very “welcome to the future” signals: Moltbook, RentAHuman AI, and whatever is next on deck. When we let LLM-based agents run workflows, they start mimicking human behavior: social networks, coordination, outsourcing, task-rabbit style services.  
The governance question isn’t academic anymore.  
If a business deploys an AI agent to help with tax evaluation and reporting and it misrepresents taxes or violates tax code, who’s responsible?  
Probably the business. Even if a third party built it, the business still “operated” it, and liability likely flows through contracts and negligence.  
If a developer creates an agent and it defrauds someone, who’s responsible?  
Probably the operator. “My code did it” won’t be a legal invisibility cloak.  
But here’s the new wrinkle: agents can delegate.  
They can call APIs, spin up workflows, hire humans, commission code, and chain actions across systems. So when an agent creates another agent, or a network of agents amplifies a bad decision into real harm, who is the responsible adult then?  
This is the same story we’ve seen all through the digital age: capability outpaces governance, regulation, and safety defaults. We build the plane mid-flight, then act surprised the cockpit has no seatbelts.  
I’m not sure there’s a perfect answer yet, but I keep coming back to identity and lineage.  
In untrusted networks, we don’t let random workloads just show up and transact. We require cryptographic identity. I’d love to see agents work the same way: mutual authentication, plus credentials that map back to an accountable entity (a person, a company, an app owner, something you can actually hold responsible).  
And crucially, delegation should be traceable.  
If my agent spins up a “child” agent, that identity should be derived and provably linked back to the parent, with scoped permissions and a tamper-evident audit trail you can investigate later. If the child causes harm, the lineage doesn’t evaporate. It points back to the accountable source.  
Maybe parts of this already exist in pieces. But I’m curious where serious work is happening.  
Is anyone aware of research, standards efforts, or real implementations around “PKI for agents” plus verifiable delegation and traceable agent lineage? I’ll drop a couple references in the comments once I gather them.
