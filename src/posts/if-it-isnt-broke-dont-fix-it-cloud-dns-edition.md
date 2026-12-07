---
title: "If It Isn't Broke, Don’t Fix It: Cloud DNS Edition"
date: 2025-11-17
tags: [security, cloud]
summary: "A practical primer on how AWS and Google Cloud implement DNS differently, and why standardizing across them makes things worse."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7396218577621544960
source: linkedin
---
A practical primer on Cloud DNS  
I’ve been wrestling with a stubborn issue for months. Fix one angle, and another pops up. Amazon Web Services (AWS) behaves one way, Google Cloud behaves another, and both worked fine on their own. Then I made the classic mistake: I tried to “standardize” them.  
That made everything worse, because you can’t standardize things that are fundamentally different.  
So if it isn't broke, don't fix it.  
Now to something more useful. DNS sounds simple, but each cloud provider implements it uniquely. Those differences matter when you’re building, troubleshooting, or trying to make multi‑cloud behave as one cohesive system. Here’s a clean look at how private DNS actually works across environments.

AWS  
AWS provides native DNS through Route 53. Every VPC gets a built‑in resolver at the .2 address of the CIDR. A VPC using 10.0.0.0/16 resolves DNS through 10.0.0.2. Instances query that resolver directly, and any private hosted zones (like host.company.pvt) flow through the same mechanism.

GCP  
GCP offers native DNS too, but the implementation is different.  
GCP VMs don’t query a fixed resolver IP. Instead, they send DNS lookups to the Google metadata server at 169.254.169.254.  
The metadata server performs two roles:  
Returning instance metadata.  
Acting as the DNS stub resolver.  
Unlike AWS, GCP has no reserved resolver IP inside your VPC CIDR. All DNS resolution flows through the metadata service. You can still define Cloud DNS private zones, and the metadata service will honor them, but the underlying process is very different.  
Same result - very different machinery.

Non‑cloud DNS Providers  
Some organizations skip cloud‑native DNS entirely because they want consistent naming across on‑prem, AWS, GCP, Azure, and anything else that enters the picture.  
In these cases, instances are pointed to external DNS servers -usually via DHCP options or manual entries in /etc/resolv.conf. Workloads query your primary and secondary servers instead of the cloud’s built‑in resolver.  
This gives you naming consistency, but you inherit responsibility for scale, resilience, and availability.

A Quick Note on Overlay Networks  
Briefly, there are additional scenarios like #ZTNA overlays and self-managed #Kubernetes clusters where DNS resolution happens inside the overlay rather than through the cloud’s native resolver. The result is the same—the application gets an IP and DNS resolution - but the mechanics differ. Worth keeping in mind, but outside the main scope here.

My trouble started when I forgot that DNS is only “simple” until you touch it. AWS and GCP deliver similar outcomes but use completely different approaches. Treating them as interchangeable is how you end up debugging at midnight.  
If you’ve dealt with #multicloud DNS chaos and lived to tell about it, I’d love to hear your playbook.
