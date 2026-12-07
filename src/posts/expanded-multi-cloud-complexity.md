---
title: "Expanded Multi-Cloud Complexity"
date: 2025-10-23
tags: [cloud, architecture]
summary: "What multi-cloud really takes to build and operate, using the ASPEC framework and the lessons of the us-east-1 outage."
canonical_url: https://www.linkedin.com/pulse/expanded-multi-cloud-complexity-post-jeff-cooper--12kgc
source: linkedin
---
![Expanded Multi-Cloud Complexity](/img/expanded-multi-cloud-complexity/hero.jpg)

Ok, so this week’s topic has been the Amazon Web Services (AWS) us-east-1 outage. My key message has been: yes, multi-region architecture can help overcome a single-region failure, and yes, multi-cloud architecture can help overcome a single-vendor failure (or lock-in). And we’ve framed this in the context of one of my mentor’s, Edward Wustenhoff's, framework - #**ASPEC**: #Availability, #Security, #Performance, #Economics, and #Change.

Before diving in, a quick disclaimer: The specifics and details here will vary widely by organization, provider, and workload. This isn’t a detailed design document - it’s more of a **back-of-napkin, whiteboard-session** exploration to illustrate the kinds of trade-offs and conversations that surface early in multi-cloud planning. The goal isn’t to get lost in the knobs and toggles, but to highlight how quickly complexity piles up once you stretch across clouds.

Regarding multi-cloud, some have said: _but doesn’t OpenShift overcome this? Or what about providers claiming “super cloud” or “cloud agnostic”?_

The key term here is **abstraction.**

Abstraction (from the Latin _abs_, meaning “away from,” and _trahere_, meaning “to draw”) is the process of taking away or removing characteristics from something in order to reduce it to a set of essential characteristics. — Source: TechTarget

Technologies like OpenShift or #Kubernetes in general “draw away from” the underlying components. Let’s say we wanted to create a **Function-as-a-Service** platform. All you need to do is bring your code — Python, Go, whatever — and our FaaS platform will run it. To overcome lock-in and maximize availability, we will be multi-cloud on AWS and Google Cloud, and also do some self-hosting in Equinix. Not a comprehensive exercise, but let’s walk through what it takes to actually do this.

**Customer Identity:** First, how will our developer customers log in? We could use AWS Cognito, or GCP Firebase Authentication, but if AWS is down, our login service is down — same for GCP. We could self-host an auth service in Equinix, but if Equinix goes down, users can’t log in. Or we could use a pure-play auth provider like Okta, hosted outside our workloads. Let’s assume we go with Okta.(But note there still is a risk, Okta can go down!)

**Internal Identity:** Next, how do our internal developers, admins, and automation tools log in? Again, we could use each provider’s native IAM, but since we chose Okta for customers, we’ll leverage it for internal users too, and federate AWS and GCP IAM back to Okta. Ok, identity solved — sort of. We’ve separated our IdP from our workloads.

**Runtime:** Now to host the functions. We’ll create containerized environments with the appropriate runtime images — Python, Go, etc. These containers will run on Kubernetes, standardized across AWS, GCP, and Equinix. We must decide whether to self-host with KOPS (max control) or use EKS / GKE (managed, but version drift and configuration variance). Because our goal is vendor neutrality, we’ll self-host Kubernetes on KOPS.

**Image Repository:** We also need a place to host our container images. AWS ECR and GCP Artifact Registry are vendor-tied. We’ll host privately on [Docker, Inc](https://www.linkedin.com/company/docker/) Hub.

**Code Repository:** That one’s easier. While AWS and GCP offer git tools, most orgs use something like GitHub, GitLab, or Bitbucket. Let’s assume [GitHub](https://www.linkedin.com/company/github/) Enterprise private repo. (Let us note GitHub Enterprise is hosted on Microsoft Azure, so we have another dependency.)

**CI / CD:** Similar story — AWS and GCP offer options, but we’ll use GitHub Actions (or CircleCI Cloud).

**Infrastructure:** Here’s where we can’t escape the differences. Kubernetes still runs _on something._ In AWS, that means EC2 instances, VPCs, Load Balancers, Auto Scaling Groups, AMIs, and infra-level logging and monitoring (CloudTrail, CloudWatch, IAM roles, S3, etc.). In GCP, it’s Compute Engine VMs, VPCs, Load Balancers, IAM, Cloud Logging. In Equinix, we’ll have to build equivalents manually. Inside each cloud, we _have_ to use its native IAM constructs — AWS requires policies/roles; GCP requires service roles/bindings. You cannot escape that.

**Networking & Delivery:** Customers need to reach our service. DNS? AWS Route 53, GCP Cloud DNS, or something else? To maximize uptime, we’ll use Cloudflare DNS. For global performance and WAF, Cloudflare CDN. Each decision removes one dependency but adds another — more vendors, SLAs, moving parts. (Let us not forget that Cloudflare had a major outage last month, so another dependency. If DNS is down, even if of our other service components are up, then our end customer cannot reach out service. see [https://www.linkedin.com/posts/jeffreywcooper\_cloudsecurity-zerotrust-pki-activity-7369102696965947392-M-hm?utm\_source=share&utm\_medium=member\_desktop&rcm=ACoAAAEK2PUBrq0hgnYOCRB2o-DXw9i1IMm3fF4](https://www.linkedin.com/posts/jeffreywcooper_cloudsecurity-zerotrust-pki-activity-7369102696965947392-M-hm?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAEK2PUBrq0hgnYOCRB2o-DXw9i1IMm3fF4))

**Network Interconnection:** How will these environments talk? We need secure paths between AWS, GCP, and Equinix — maybe IPsec tunnels, Direct Connect, Interconnect, or transit via Cloudflare or Megaport. That’s three sets of peering agreements, three billing models, and three failure domains. We could attempt to use local VPN constructs, but realistically we’ll rely on a third-party like Cloudflare Connectivity Cloud.

**Data Replication & State Management:** Now comes the hardest part — keeping data in sync. If our service stores anything persistent (user data, logs, metrics, stateful workloads), we need replication across clouds. Do we run managed DBs in each cloud and sync them? That’s three engines, three replication models, and a consistency nightmare. Or do we self-host Postgres or Cassandra and replicate over tunnels? Now we have latency, egress cost, and ops overhead. Either way, global state synchronization isn’t free — it’s where the real pain lives. Depending on use case, maybe Redis or Couchbase Capella fits, but same challenge. (Again, note these are yet other cloud services that could independently be down and affect our overall availability.)

**Security & Observability:** Security tools add another layer. Do we use AWS GuardDuty, GCP Security Command Center, or a neutral vendor? For monitoring, CloudWatch, Cloud Logging, or “agnostic” like [Datadog](https://www.linkedin.com/company/datadog/) or [New Relic](https://www.linkedin.com/company/new-relic-inc-/) ? Even then: _where are they hosted?_ If Datadog is hosted on AWS and AWS fails, we lose visibility. Self-hosting Prometheus/Grafana/Loki adds maintenance and storage overhead. Even “agnostic” monitoring isn’t truly independent — it just hides dependency behind another logo.

**Remote Access:** Administrators and SREs still need access. AWS and GCP each have their own remote access models, but if we want a unified approach, we’ll need a third-party zero-trust or VPN solution — maybe [Tailscale](https://www.linkedin.com/company/tailscale/) or Cloudflare Access. Each requires identity integration, key management, and policy enforcement across clouds. And access must be logged — back to CloudTrail, Cloud Logging, and whatever Equinix provides. Because Tailscale is decentralized and poses less risk of a single point of failure, let's assume we go with that (and shout out to [Alex Lin](https://www.linkedin.com/in/lin-alexander?miniProfileUrn=urn%3Ali%3Afs_miniProfile%3AACoAACCXm5kBaEj6rd7kifKL4nGvTF_ShrgEXEc) for introducing me to Tailscale).

By now, even our “simple” Function-as-a-Service spanning three environments has become a sprawl of interconnections, IAM models, networks, replicated data stores, monitoring agents, and remote-access tools. Every abstraction hides one layer of complexity but creates another elsewhere.

So yes, multi-cloud _can_ increase availability and reduce lock-in — **if your use case truly justifies it.** But it also multiplies cost, complexity, and compliance overhead. Even in OpenShift, you can normalize the **data plane**, but the **control, identity, and audit planes** remain pinned to the underlying clouds.

If that felt exhausting to read — good. That’s exactly what it _feels like_ to build and operate multi-cloud.

#CloudSecurity #ZeroTrust #Architecture #ASPEC #MultiCloud #DevOps
