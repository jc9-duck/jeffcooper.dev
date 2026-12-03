---
title: "Why Hyperscaler Outages Still Catch Us Off-Guard"
date: 2025-11-25
tags: [cloud, architecture, security]
featured: 3
summary: "Why availability zone, region and global failures are different, and what each means for your resilience plan."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7398873400061919232
source: linkedin
---
(and what AWS’s #architecture actually means for your resilience strategy)  
Several of my recent posts on the Amazon Web Services (AWS) and Cloudflare outages generated great  comments, so thanks to everyone who jumped in. The outages keep coming, and the conversations keep getting better. Let’s dig one level deeper.  
When I speak on this topoic, I break cloud architecture into three layers: Availability Zone (AZ), Region, and Global. I’ll use AWS here, but the pattern holds across hyperscalers.  
And for those studying for AWS certifications, this absolutely shows up:  
If you’re working on Solutions Architect Associate, you need a firm grasp of AZ vs Region. For Solutions Architect Professional, you need that plus a mature understanding of global services and global blast radius. These aren’t just exam trivia. They show up in real system design, and they absolutely resurface during events like the October 20 outage.  
AZ– where your “server” really lives  
An AZ is one or more discrete data centers with separate power, networking, and connectivity, but treated as a single logical failure domain.  
Anything that behaves like “a server” lives here:  
EC2 instances live in exactly one AZ.  
Their EBS volumes are bound to that same AZ.  
If you want resilience, you spread instances across multiple AZs behind a load balancer. One AZ can implode and your workload keeps running.  
Region – where real resilience starts  
A Region contains three or more AZs, physically separated by meaningful distance (up to ~100 km) but interconnected with low-latency, high-throughput links.  
Regional services include:  
S3  
KMS  
GuardDuty  
EFS  
On October 20, AWS us-east-1 had DNS resolution issues for DynamoDB endpoints that cascaded into disruption for many dependent services. Meanwhile, other AWS Regions had a perfectly normal morning.  
Multi-region architecture turns this to an annoyance, not a catastrophe.  
Global services – the highest blast radius  
Some services span the entire AWS partition:  
Route 53 DNS uses global and edge infrastructure. A DNS disruption can ripple through many Regions.  
IAM runs as Region-based services with a global control plane. When IAM is degraded, it may affect all Regions.  
This is why I keep hammering on the same point:  
Know where your dependencies actually live.  
AZ. Region. Global.  
Then architect for the failure domain you’re not willing to tolerate.

- Multi-AZ protects you from building-level failures.
- Multi-Region protects you from a us-east-1-style bad day.
- Multi-account protects you from the worst-case security scenario, like a compromised root credential.

The cloud gives us exceptional building blocks. Resilience comes from understanding where they live, how they fail, and how your architecture responds.  
How are you thinking about AZ, Region, and Global design? Is your #resilience story based on architecture or hope 🤣 ?
