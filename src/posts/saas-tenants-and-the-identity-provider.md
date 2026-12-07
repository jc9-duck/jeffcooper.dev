---
title: "SaaS, Tenants, and the Identity Provider"
date: 2026-10-22
tags: [cloud, security]
summary: "Why your identity provider secures only one of two doors into a SaaS tenant, and how to ask vendors about the other."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7519059789851541505
source: linkedin
---
“We can’t get into your tenant without authenticating through your identity provider.”

I hear this in SaaS security reviews. It’s true. It’s also half the picture.

There are two ways into a SaaS environment.

Door one is the application. Your users, and the vendor staff who support your team, come in through your corporate IdP. You set the MFA, the conditional access, and the offboarding. You can shut it off.

Door two is the provider’s cloud control plane. Their cloud accounts, their IAM, their console and APIs. From there, their engineers can reach the OS, the database, the queues, and the application logs. That door is governed by their identity provider and their admins. Your IdP has no say.

This is the shared responsibility model with one more layer. When you own the cloud account, you hold door two yourself, and the cloud provider has its split. In SaaS, it’s you, your provider, then the cloud provider. Your SaaS provider holds the access you would have had.

On a typical Linux and open source stack, that path can reach records during database troubleshooting, live data in caches and memory dumps, and payloads in debug logs.  
None of this means vendors are careless. Many put real controls on door two. But SOC 2 and ISO 27001 won’t tell you how deep those controls go on this question. You have to ask, often under NDA. Ask who can reach production data, how it’s approved, and how it’s recorded. And the cheapest control is sending less data in the first place.

Your IdP secures door one. Who secures door two?

How do you validate door two with your SaaS vendors?
