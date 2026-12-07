---
title: "Are you over-modularizing your infrastructure?"
date: 2025-06-03
tags: [architecture, security]
summary: "How splitting Infrastructure as Code into too many modules can decouple linked resources and leave orphaned DNS records and security risk."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7335705098519498752
source: linkedin
---
Modular code is a superpower in software and infrastructure development. It brings reusability, clarity, and scalability. But like any power, if overused or misapplied, it can backfire.

Take Infrastructure as Code (IaC), for example. Let’s say your web service is defined in one module, and your public DNS entry is defined in another.

Keeping DNS entries separate can give you a clean, centralized view, making it easier to audit, manage, and apply consistent naming conventions or access controls across all domain records. But now you’ve decoupled two things that are inherently linked.

If that web service changes or is destroyed, are you sure the DNS record is updated too? Or does it linger as an orphaned resource?

Alternatively, you can define the DNS entry within the web service module itself. This ensures tight coupling—the DNS is provisioned and decommissioned alongside the service. But then you lose that centralized view of all DNS records.

Neither approach is universally better. It depends on your environment and priorities. But if your codebase gets too modular without strong relationship tracking—such as tagging, dependency mapping, or using tooling that understands infrastructure lifecycles—you'll likely end up with stale, broken, or forgotten pieces.

Here are a few real-world examples where over-modularity can cause issues:

- IAM Roles and Lambda Functions: Define them separately and you might leave unused IAM roles behind when the Lambda is removed. Define them together, and lifecycle management is easier.
- Security Groups and EC2 Instances: If security groups are in a different module, they may not get destroyed when the instance is deleted—leaving ports unnecessarily open.
- Cloud Storage Buckets and Services: Buckets built for “reuse” across projects can become ghosts when the consuming service is gone, potentially introducing data sprawl or security risk.

Modularity is great—but it needs to be balanced with clear dependency management and lifecycle awareness. Without that balance, modularity can create more problems than it solves.
