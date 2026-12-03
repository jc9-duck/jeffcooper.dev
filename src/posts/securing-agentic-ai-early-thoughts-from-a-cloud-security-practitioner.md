---
title: "Securing Agentic AI: Early Thoughts from a Cloud Security Practitioner"
date: 2025-08-26
tags: [ai, security, cloud]
featured: 6
summary: "Where IAM, Zero Trust and attack surface management stop being enough for agents, and what decentralized identity might add."
canonical_url: https://www.linkedin.com/pulse/securing-agentic-ai-early-thoughts-from-cloud-jeff-cooper--s4x7c
source: linkedin
---
![Securing Agentic AI: Early Thoughts from a Cloud Security Practitioner](/img/securing-agentic-ai-early-thoughts-from-a-cloud-security-practitioner/hero.jpg)

### TL;DR

Agentic AI introduces new risks in autonomy, alignment, speed, and scale. Traditional approaches like IAM, Zero Trust, and attack surface management remain essential, but they are not enough. At the same time, decentralized concepts—identity wallets, blockchain consensus, distributed resilience—may offer alternative or complementary models. This document explores both: the traditional ways we might extend what we know, and the decentralized approaches that may be necessary when traditional controls fail to scale.

* * *

### Introduction

Generative AI has already moved at a staggering pace. It was only in November 2022 that ChatGPT introduced the public to large language models, and since then AI has spread into nearly every domain—business, education, healthcare, manufacturing, even children’s toys. Agentic AI is the next step: systems that don’t just respond but act, adapt, and pursue goals with autonomy.

OpenAI’s **Model Context Protocol (MCP)** and similar frameworks are designed to allow **many agents to interact not only with each other but also with your data sources, services, and resources across your environment.** This creates a network effect: risks are no longer linear, they grow exponentially as interactions multiply.

Agents won’t live in isolation. They will become part of human workflows, even human teams. Imagine a daily scrum: today a leader and developers review tasks. Tomorrow, you may have three agents in the same meeting—one coordinating JIRAs, epics, and bugs; another running automated QA tests; another writing documentation. Agents will operate alongside people and other agents, effectively as team members.

The question is no longer whether agents will be embedded in our systems. The question is: **how do we govern and secure them?**

* * *

### Identity and Access Management (IAM)

### Traditional Model

Identity has always been the foundation of security. In modern systems, every user, service, or device is an identity. Policies and roles determine what they can access and under what conditions. But agentic AI complicates this dramatically.

One challenge is **identity context**. When an agent acts, under whose identity is it operating? Today, when I log in, my role defines what I can view or edit. For automation, the lines blur. Is the agent running under its own broad system account, or is it mimicking the identity of a specific user? Ideally, the agent should inherit the narrowest possible set of permissions—reflecting the **least privilege** of the role it represents.

The risk grows when agents aggregate across multiple sources. If a user can only read data in the traditional interface, they should not suddenly be able to write through the agent. Yet this is possible if the agent operates under a **“super identity”** that collapses roles and privileges. This problem already exists in IAM today, but agents amplify it.

Auditability is another concern. When the agent queries, modifies, or deletes data, is it clear whether it did so under its own credentials, or on behalf of a specific user? Strong traceability is essential to prevent privilege escalation, impersonation, or data leakage when multiple users interact with the same agent.

**How agents access data:**

-   Keys and tokens are common, but static and dangerous.
    
-   Federated identity (OIDC, OAuth) is the north star: short-lived, traceable, Zero Trust aligned.
    
-   Username/password is still required for legacy systems, though risky.
    
-   Transitional approaches: wrapping legacy systems behind OIDC proxies or API gateways, vaulting static secrets, issuing short-lived credentials.
    

### Decentralized Model

This may be the **inflection point for decentralized identity (DID)**. Instead of force-fitting agents into legacy IAM, we could leverage identity wallets, verifiable credentials, and decentralized identifiers.

In this model, each agent carries cryptographic proof of identity, verifiable across systems without a single central authority. This could scale more naturally to thousands of agents acting across multiple organizations and environments.

DID has struggled to find a killer app. Agentic AI may provide it. The ability to bind an agent’s actions to a portable, verifiable, cryptographic identity could finally give decentralized identity a real use case at scale.

* * *

### Zero Trust for Agents

### Traditional Model

Zero Trust is built on the principle of default deny: every request must be authenticated, authorized, and conditional. For humans, Zero Trust already considers IP, device posture, time-of-day, and access patterns. For agents, the same controls apply.

Pre–Zero Trust, it was difficult to differentiate user and admin access on the same system. With Zero Trust, this granularity is possible. For agents, we extend it further: the same VM might allow a user-agent to act via HTTPS but restrict an admin-agent to SSH with specific keys. These fine distinctions are feasible and must be carried forward **at scale** for agentic access.

Agents should ideally only run in **hardened environments**—dedicated “agent servers” with the right certificates and posture checks, so an agent can’t just run from anywhere.

### Decentralized Model

But what if Zero Trust is not enough? Blockchain and distributed systems provide another playbook. They assume hostile actors, enforce consensus, and survive node failures.

Instead of trusting a single hardened container, we could design systems where **multiple agents validate and approve each other’s actions before they are executed.** Quorum, consensus, and distributed checks become the guardrails—trust the math, not the agent.

* * *

### Attack Surface in an Agentic World

### Traditional Model

The attack surface is every point of ingress and egress.

Think of it like hotels. A Motel 6 exposes every room directly to the outside; each door and window is a potential entry point. A Marriott funnels everyone through a few controlled entrances, with halls and lobbies protecting access.

Cloud complicates this because services often create hidden endpoints. Spin up an AWS API Gateway, and you get both your vanity URL and an auto-generated public endpoint. Ditto with databases, load balancers, CloudFront.

Agentic AI compounds the problem: more agents, more endpoints, more exposure. Traditional defenses—WAFs, CDNs, DNS filtering, IP reputation blocking—still apply. But every new agent increases the surface to protect.

### Decentralized Model

Decentralization changes the picture. By design, it **increases the number of entry points**, but it also **increases resilience**.

A DDoS against one central endpoint is easier than trying to take down a thousand distributed ones. Blockchain demonstrated this: assume hostile actors, spread the load, and the system survives.

For agentic AI, decentralization doesn’t remove risk—it transforms it. The challenge shifts from catastrophic single-point failure to coordinating and defending many smaller, hardened points across the system.

* * *

### Autonomy and Non-Determinism

### Traditional Model

Traditional software is deterministic: same input, same output. Agents built on LLMs are **non-deterministic**: they improvise, hallucinate, and even their creators can’t always explain why.

Controls must shift from predicting outputs to bounding actions. Sandboxes, scopes, and explainability tools are critical. Human-in-the-loop escalation can help, but history shows humans eventually fade from the loop.

### Decentralized Model

Quorum is an alternative. Instead of trusting one agent, have multiple independently evaluate and act only when a majority agree. This mirrors blockchain consensus: preventing a rogue agent from derailing the system.

It’s costly and complex, but in high-stakes contexts, the redundancy may be worth it. This is essentially the Byzantine Generals problem applied to AI: ensuring the system still functions correctly even when some participants are faulty or malicious.

* * *

### Rewards, Guardrails, and Responsibility

### Traditional Model

Agents chase rewards. Reinforcement learning proves this works—but misaligned rewards cause harm, as seen with social media algorithms maximizing engagement over truth.

For agentic AI, rewards must be narrowly scoped, legal, ethical, and aligned to business outcomes. Guardrails must enforce not just what agents _should_ do, but also what they _must not_ do.

Accountability is unresolved. If I push bad code, I’m responsible. If an agent causes harm, who is liable? The developer, the operator, the business?

### Decentralized Model

One solution may be layered governance. Multiple supervisory agents monitor others—like distributed consensus, but for policy enforcement. Another is building reward functions that include **peer validation**, so an agent only gets rewarded when others corroborate its action.

This creates distributed accountability and reduces reliance on any single point of failure—human or agent.

* * *

### Governance and Oversight

### Traditional Model

Governance defines how agents are approved, monitored, and retired. Every action must be logged, attributable, and reversible where possible. Oversight must be continuous, not point-in-time.

### Decentralized Model

Governance may also need to be distributed. Supervisory agents could enforce rules on operational ones, creating **checks and balances** similar to blockchain’s distributed trust. Quorum, consensus, and redundancy provide resilience. Trust the system, not the agent.

* * *

### Distributed Consensus and Oversight

Blockchain solved problems that rhyme with agentic AI: untrusted participants, hostile actors, leader election, quorum, and self-correction. Traditional distributed systems solved some of these, but in closed environments. Blockchain pulled them together for open, adversarial networks.

Agentic AI faces the same categories of problems. Agents will fail, be compromised, or act maliciously. The system must function anyway.

Blockchain-inspired ideas—quorum reasoning, redundancy, fault tolerance, self-correcting rollbacks—could provide the external guardrails needed.

* * *

### The Network Effect: Model Context Protocol (MCP)

MCP highlights the shift from single agents to ecosystems. Agents interact with data, services, and each other. Risks grow exponentially as interactions multiply.

Agents won’t just collaborate—they’ll be teammates. Scrum meetings may soon include human leaders, developers, and agents managing JIRAs, QA, and documentation. The governance challenge is no longer just one model, but **the emergent behaviors of human–agent teams.**

* * *

### Speed and Scale

The adoption curve of AI outpaces PCs, internet, and smartphones. By 2025, AI is everywhere—business tools, personal devices, industrial systems, even toys.

Governance lags. Calls for pauses (Musk, Fridman, Harari) are unlikely to succeed globally. Instead, we are in an **arms race**, with security trailing capability. Risks multiply daily.

* * *

### Closing Footnote

I am not an AI or security researcher. I am a **cloud security architect by trade** and an **AI enthusiast building small projects to learn.** Perhaps a “semi-educated dabbler” at best. I’ve studied blockchain and worked in nonprofit decentralized identity. This paper is me applying what I know of cloud, Zero Trust, and distributed systems to the emerging challenges of agentic AI.
