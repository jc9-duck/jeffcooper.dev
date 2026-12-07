---
title: "A Few Hesitations About Multicloud"
date: 2025-05-06
tags: [cloud, security]
summary: "Why multicloud makes security harder: each provider implements the same principles differently, so complexity compounds."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7325534189636734976
source: linkedin
---
Whenever I hear people tout the benefits of #multicloud, I feel some hesitation. For the sake of discussion, let us consider Amazon Web Services (AWS) and Google Cloud.  
The Solutions Architect in me appreciates that each provider excels in certain areas, enabling you to choose the best technology for the task at hand. At the same time, the Security Architect in me gets uneasy—because while it’s great to leverage best-of-breed technology, securing even one platform is hard enough, and adding another only compounds the complexity.  
And it’s not just that securing two platforms is challenging—the real kicker is that the mechanisms are different, in some cases the exact opposite.  
To illustrate just how different these mechanisms can be, consider AWS vs. GCP #IAM:  
IAM in AWS vs. GCP: Opposite Approaches to Access Control  
One subtle but critical difference between AWS and GCP IAM models: they approach access control in opposite ways.  
In AWS, a restrictive policy anywhere (like an explicit deny) will override more permissive ones. The system errs on the side of least privilege and caution.  
In GCP, permissions are additive — a parent resource’s permissions can override a child’s restrictions unless a separate deny policy is explicitly configured.  
In short:  
AWS: Restriction wins  
GCP: Permission wins  
Understanding this foundational contrast helps avoid surprises when working across clouds.  
So if you find yourself in a multi-cloud scenario, yes, the principles are the same. For example, in IAM: grant least privilege access, use temporary credentials rather than long-term keys or usernames and passwords, log and monitor activity, audit access, and regularly review permissions. Avoid managing individual users directly. Instead, manage access through roles and service accounts.  
But remember: while the principles are consistent, the way you implement them varies widely across cloud providers. Make sure your team understands not just the what, but the how—because in multi-cloud, nuance is everything.
