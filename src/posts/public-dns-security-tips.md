---
title: "Public DNS Security Tips"
date: 2025-05-13
tags: [security, cloud]
summary: "Why public DNS reveals your infrastructure to attackers, and best practices for naming, cleanup, monitoring and separating internal from external zones."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7328166124833910785
source: linkedin
---
## Public DNS Security Tips (post 1 of 2)

*Originally posted 2025-05-13 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7328166124833910785)*

Domain Name System (DNS) runs the internet. It converts friendly names like mozilla . org into IP addresses like 35.190.14.201. While this translation is essential for usability, it also introduces a visibility layer that can be exploited. Because these lookups are public by nature, they expose your infrastructure to potential reconnaissance and targeting. Our phones and laptops need to look up this info to connect, which means a human—or an attacker armed with automation—can do the same.  
Security tip: your public DNS is no secret.  
Anyone can use Open Source Intelligence (OSINT) tools like nslookup, dig, amass, or DNSDumpster to enumerate public DNS records. These records often reveal valuable metadata about your infrastructure that can inform attacker targeting strategies, such as:  
IP addresses (which can reveal your cloud provider and region)  
Service type and function based on naming (e.g., bastion.example.com, vpn.example.com, database.example.com)  
Legacy or deprecated environments  
This level of information disclosure gives attackers a starting point to map your attack surface and potentially target specific services.  
An attacker could easily script a tool to enumerate DNS. Once the subdomains are identified, they can begin probing each service for responses. Attackers will check whether the service responds on HTTP(S), SSH, RDP, or other common ports. This reconnaissance helps identify what services are running and whether they can be exploited. Additionally, if a DNS record exists with no valid target—such as a deprovisioned resource—it can result in a dangling domain scenario. This occurs when a subdomain still points to a previously used external service (like an S3 bucket or a cloud app) that is no longer active. An attacker could claim that abandoned service and serve malicious content under your subdomain.

## Public DNS Security Tips (post 2 of 2)

*Originally posted 2025-05-13 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7328166137555308545)*

Public Domain Name System Best Practices  
Avoid overly descriptive subdomain names – Use abstract or non-revealing names where possible (e.g., avoid vpn, bastion, admin, etc.).  
Clean up unused or orphaned records – Regularly audit your DNS zones to remove stale records that may point to deprovisioned infrastructure.  
Don’t assume DNS configuration is secure – Just because a subdomain points to an IP you no longer own doesn’t mean it’s harmless. Subdomain takeover via IP reassignment is rare but possible.  
Use DNS monitoring and DNSSEC wisely – Leverage DNS monitoring tools or Attack Surface Management (ASM) platforms to watch for changes, expired domains, or unexpected configurations. While DNSSEC helps ensure authenticity, it doesn't hide your records or protect against service misconfigurations.  
Segment internal vs external DNS – Ensure internal-use-only services are not exposed in public zones. While split-horizon DNS can be feasible, there are many strong reasons to maintain separate public and private DNS zones—for example, when using Zero Trust tools that abstract DNS resolution from the underlying IP address. Limit your public DNS entries to only the services that absolutely need to be internet-facing. Minimize what is publicly exposed in the first place.  
Takeaway: DNS is one of the easiest recon points for attackers. Effective defense starts with knowing what your infrastructure is exposing publicly—and actively monitoring and minimizing that exposure.
