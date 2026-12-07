---
title: "Designing for Resiliency: Lessons in High Availability and Rapid Recovery"
date: 2025-06-25
tags: [architecture, cloud]
summary: "Why fast detection and rapid recovery matter more than chasing every failure, with AWS Zonal Autoshift as an example."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7343488231474176000
source: linkedin
---
I recently had a great conversation with one of my mentors, Edward Wustenhoff, about designing resilient, highly available architectures. One key takeaway: yes, you should absolutely plan for high availability—but you can't predict every failure. Beyond a certain point, additional effort yields diminishing returns (meaning increased costs and delays for reduced value add).  
Instead of chasing every edge case, focus on fast detection and rapid recovery. Outages are inevitable—what matters is how quickly you can detect and recover.  
This concept came up again in a recent AWS re:Invent talk about their "Zonal Autoshift" service. Zonal Autoshift, a new AWS offering that helps reroute traffic during infrastructure issues, highlights a subtle but important distinction: the challenge isn't always a full "blackout" outage. Sometimes it's a "gray out" or "brown out"—a partial or intermittent failure.  
Traditional health checks might miss these. They often rely on a service failing multiple times in a row, which intermittent issues can avoid. What makes Zonal Autoshift compelling is its use of multiple telemetry signals to detect degraded performance and either shift traffic automatically or alert operators to take action.  
It's a solid reminder: resiliency isn't just about avoiding failure, but about recognizing and recovering from it—fast. That was the core of my conversation with Edward: build smart, plan for recovery, and keep learning from every incident.
