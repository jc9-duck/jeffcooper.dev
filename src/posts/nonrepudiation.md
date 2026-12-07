---
title: "Nonrepudiation"
date: 2024-10-16
tags: [security]
summary: "Why shared API keys break nonrepudiation, making it impossible to answer \"who did it?\" when something goes wrong."
description: "Nonrepudiation: Don’t Be That Team With Shared Keys"
canonical_url: https://medium.com/@jeffcoop9/nonrepudiation-e367d5ff9247
source: medium
---
![Nonrepudiation](/img/nonrepudiation/emfih0rdveesgtkbpgy4ew.jpeg)

**Nonrepudiation: Don’t Be That Team With Shared Keys**

Recently, my team faced a classic “who did it?” problem — trying to figure out who made a specific API call in one of our test environments. The catch? The development team was using a shared API key, which made pinpointing the individual responsible pretty much impossible. In the cybersecurity world, we call this a [nonrepudiation](https://www.techtarget.com/searchsecurity/definition/nonrepudiation) issue.

Nonrepudiation ensures that no one can deny sending a message, approving an action, or unlocking a lock, so to speak. But when keys are shared, it becomes impossible to determine who exactly was involved — the foundation of nonrepudiation crumbles.

**The Problem With Shared Keys: A Simple Analogy**

Imagine we have a lock and one key. Only one person has this key. If that lock is unlocked, we know who did it. This is nonrepudiation.

Now, let’s say we make a copy for another person. Both now have the key, and if the lock gets opened, we’re left guessing — was it person A or person B? Add a few more people, and suddenly we have multiple identical keys. If that lock gets unlocked, anyone could deny being the one who did it. We lose accountability.

In the physical world, this is a security mess. In the digital world, it’s no different. Yet, on any given day, in countless organizations, we see API keys, SSH keys, and shared service account credentials being passed around like candy. This creates a major nonrepudiation headache.

**The Better Approach: Unique Credentials**

Long-term shared credentials — API keys, SSH keys, usernames/passwords — are just bad practice. Necessary evils, maybe, but certainly not ideal. Thankfully, there are ways to fix this.

1\. Usernames and Passwords: Credentials should be unique to each individual. If a shared service account is unavoidable, use a password vault that stores the password encrypted and requires strong authentication to access it. At least this way, you’ll know who accessed it and when. Enterprise tools like SailPoint even rotate passwords after each access, but simpler solutions can work for smaller teams too.

2\. SSH Keys: Each person should have their own unique SSH key pair. This allows every SSH session to be logged and traced back to the individual. Better yet, use cloud-native tools. AWS offers Systems Manager Session Manager ([SSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)), and Azure has their [Bastion](https://learn.microsoft.com/en-us/azure/bastion/bastion-overview) service — both avoid the need for keys altogether by leveraging identity-based access.

3\. API Keys: API keys should not be directly accessed by developers or hard-coded into applications. Instead, use a vault like AWS [Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html) or Systems Manager Parameter Store, or HashiCorp [Vault](https://www.hashicorp.com/products/vault). Applications can fetch secrets securely without human intervention. It makes a big difference in keeping credentials safe.

**The Zero Trust Model**

A step beyond these practices is implementing Zero Trust Privileged Access. Tools like [StrongDM](https://www.strongdm.com/zero-trust) act as a broker between users and the resources they need. Instead of handing over the key, it programmatically inserts credentials when required — keeping them out of human hands and ensuring that access is tied to individual identities. It’s Zero Trust at its finest.

**The Bigger Picture: Using Corroborating Data**

In scenarios where shared credentials are still being used, it can be challenging to identify who made a specific API call. However, corroborating data can help narrow it down. For example, consider additional data sources such as network logs that capture access to the given URL or resource where the API was invoked. If you have access to resource logs or [HTTP headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers) (some logs capture), they may include valuable information like timestamps, source IP addresses, session IDs, user-agent strings, or referer URLs. All of these can help correlate which user was likely accessing the service.

It’s challenging, but these additional data points can sometimes provide the clues needed to identify the responsible party.

**Conclusion: Enforce Nonrepudiation**

Don’t be like the team that shares keys with abandon. Enforcing nonrepudiation is crucial for security. Using unique credentials is a low-cost, high-value step you can take today. Depending on the size and maturity of your organization, you might also explore more sophisticated solutions to manage credential security at scale.

Ultimately, make sure you’re never stuck trying to figure out “who did it” with no way to prove the answer.
