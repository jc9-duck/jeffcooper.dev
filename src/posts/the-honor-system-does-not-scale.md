---
title: "The Honor System Does Not Scale"
date: 2024-07-30
tags: [security, architecture]
featured: 4
summary: "Why Zero Trust has to replace implicit trust, since you can't count on every employee doing the right thing."
source: linkedin
---
As part of an ongoing Zero Trust project, I reviewed a security change with colleagues this week. I explained the security and data benefits of Protocol A used by App 1 over Protocol B used by App 2. After a thorough discussion, “Joe” suggested he could make App 2 work like App 1. While Joe's effort is commendable, the reality is that the other 11,999 employees might not follow suit. Joe’s implicit question was, “Hey, don’t you trust me?” In a Zero Trust world, the answer is, “No.” This isn’t personal; it’s about the system not trusting anyone implicitly. The “Honor System” does not scale.

Consider this analogy: I lock my doors when I am away and at night. I trust my neighbor John on my left and Nichole on my right. I also trust Marco and Shaum across the street, and even the neighbors who sing karaoke too loudly and off-key. But beyond them, I don’t know everyone in my neighborhood. Similarly, in cybersecurity, we can’t rely on implicit trust because we don't know all potential actors on the internet.

As we approach Zero Trust, we must separate human nature and community trust from our systems and networks. We must assume breach, eliminate implicit trust, enforce least privilege access, and inspect all traffic. On the Internet, everyone with a public IP address is essentially a neighbor and only a few network hops away. Even entities we “think” we trust, such as employees or on-premises networks, may be compromised by malicious insiders, compromised credentials, or a connected third-party actor with network access.

In conclusion, adopting Zero Trust principles is crucial. Our systems must be designed to operate without implicit trust, ensuring security and resilience in an ever-connected world.
