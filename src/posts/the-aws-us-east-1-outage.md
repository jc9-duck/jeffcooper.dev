---
title: "The AWS us-east-1 Outage"
date: 2025-10-20
tags: [cloud, architecture]
summary: "What the AWS us-east-1 outage does and doesn't show about resilience, multi-region design, and the risk of concentrating on one provider."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7386144626467954688
source: linkedin
---
## Posted 2025-10-20

*Originally posted 2025-10-20 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7386144626467954688)*

Amazon Web Services (AWS) us-east-1 had a rough day.  
Cue the LinkedIn commentary.  
Every time this region stumbles, my feed fills with two familiar reactions:  
1. The dogpilers — gleefully dunking on AWS.  
2. The high-availability evangelists - touting how their multi-region architectures are immune.  
Both have a point… but let’s keep some perspective.  
First, we all live in glass houses. Most of us run architectures far less complex than AWS (or GCP, or Azure) - and we still have outages. Often they’re self-inflicted: misconfigurations, buggy code, expired certificates, forgotten dependencies. Running hyperscale infrastructure is brutally hard.  
Second, yes - if your service truly cannot tolerate downtime, you should absolutely invest in architectures that span multiple regions or even multiple clouds. For mission-critical systems, high availability isn’t a luxury; it’s a necessity.  
But here’s the missing conversation:  
Not everyone needs that level of resilience.  
Borrowing from Edward Wustenhoff, good architecture balances ASPEC — Availability, Security, Performance, Economics, and Change.  
Today we’re fixated on Availability, but that doesn’t live in a vacuum.  
Every “9” you add to uptime increases the surface area to Secure, the Performance trade-offs to manage, the Economics to justify, and the Change complexity to handle. HA always comes with real trade-offs.  
Your app might need a complete rewrite to support multi-region replication.  
Your infrastructure might need re-engineering.  
Your teams may need new skills and processes.  
And in some regions — like the UAE or Bahrain — legal or privacy constraints might even prevent data from leaving the country.  
So before you start re-architecting everything, pause.  
Ask yourself:  
What are our actual uptime requirements?  
What level of downtime is acceptable to the business?  
Does the cost-to-benefit math make sense?  
And if you do go multi-region — don’t just design it. Test it.  
A failover plan that’s never been exercised is just a PowerPoint fantasy.  
So when your CIO or Product Manager has that knee-jerk reaction to “make it all HA,” take a breath. Push back—respectfully. Ask if they’ve considered ASPEC in the decision. Is the added complexity, cost, and operational burden truly worth it? Sometimes the smarter architecture is the simpler one.

## Posted 2025-10-20

*Originally posted 2025-10-20 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7386179775079497728)*

Not defending Amazon Web Services (AWS) or any of its vendors—and not directing this at any one person—but a reminder: we, the customers, own due diligence.  
If our businesses depend on a SaaS platform like Toast (or any vendor), it’s our responsibility to ask the hard questions before an outage:

- What’s your SLA?
- What’s your uptime history?
- How do you handle failover or redundancy?

We’d never buy a restaurant building without checking the plumbing, wiring, or roof. Yet many businesses sign up for critical cloud services without verifying the infrastructure that keeps them running. (And yes, that analogy extends well beyond restaurants.)  
Looking at Toast’s System Status update from October 20, they wrote:  
“We are aware of a Third Party partner outage affecting multiple Toast systems and are investigating.”  
That’s technically accurate—but incomplete. A more transparent message might read:  
“There is a Third Party outage, and we did not design our system with resilience to handle such an event.”  
—or—  
“There is a Third Party outage, but we remain within our SLA.”  
Because in truth, it’s only a real problem if the outage exceeds the service-level availability we agreed to.  
We should also ask ourselves an honest question:  
Would we be willing to pay more for higher availability?  
If our vendor operates in a single region, expanding to a multi-region architecture isn’t free—and vendors rarely absorb that cost out of goodwill. If avoiding downtime means higher infrastructure and operations costs, could we (or would we) pay for that resilience?  
Cloud doesn’t remove accountability—it redistributes it. Knowing where our responsibilities begin is part of running a resilient business.

## Posted 2025-10-22

*Originally posted 2025-10-22 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7386782850370400257)*

As I continue seeing all the noise after the Amazon Web Services (AWS) us-east-1 outage, in addition to the calls for multi-region architecture, another theme has emerged: go multi-cloud.  
If we view this through the lens of #ASPEC (Availability, Security, Performance, Economics, Change) Yes, multi-cloud can boost Availability. But it also increases Security complexity, Economic cost, and operational fragility and Change complexity - and in many cases, those risks outweigh the benefits.  
Most organizations still struggle to fully secure and operate one cloud well.  
IAM is complex. Networking and segmentation are complex. Monitoring, encryption, and incident response each have their own learning curves.  
When you add another cloud, you don’t just add redundancy - you multiply complexity.  
Each provider’s IAM behaves differently (AWS, GCP, Azure, Oracle, etc.), so you must deeply understand each model’s evaluation logic, inheritance, and privilege boundaries. The same applies to networking: how routing, isolation, and regional design are implemented varies widely. Managing those differences consistently is hard, even for mature teams.  
I say this from experience. My team delivers solutions that span multiple clouds, and I see the tradeoffs firsthand. Once you’re inside an operating system, container, or pod, the fundamentals look familiar. But it’s the ecosystem - the IAM model, the networking constructs, the service boundaries, and each provider’s quirks - that creates the real friction. That’s where the operational and security overhead lives.  
Even infrastructure as code introduces added complexity. Each cloud requires its own provider, its own syntax, and its own nuances. The result is multiple “similar but different” code blocks - hard to reuse, harder to test, and even harder to maintain. Small differences in how AWS, Azure, or GCP handle resource lifecycles or dependency graphs can quietly introduce drift and operational risk.  
And realistically, there are far more breaches caused by a single misconfigured cloud resource than by a cloud provider outage. That’s not theoretical - that’s what the data keeps showing.  
Multi-cloud can also hide single points of failure. If Azure/Entra ID is your identity provider and Microsoft has an outage, access to all your federated clouds could fail. “Break-glass” accounts might help, but they introduce more credentials to protect, rotate, and audit.  
For most organizations, the smarter takeaway from the outage isn’t “go multi-cloud.”  
It’s get multi-region right within the cloud you already use.  
Design for resilience. Test failover. Reduce dependencies. And keep the architecture simple enough to secure.  
❓ Where others land on this - do you see multi-cloud as resilience or risk?

## Posted 2025-10-23

*Originally posted 2025-10-23 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7387232321982124032)*

If the cloud has so many risks and a single provider can take down a swath of the Internet, would you go back to your self-hosted solution?  
One last post to round out the week of the Amazon Web Services (AWS) us-east-1 epic outage...  
This week, I’ve written about multi-region and multi-cloud strategies - but let’s zoom out for a minute. What if the real issue is centralized clouds themselves?  
Much love and respect to DHH (David Heinemeier Hansson) - to many (myself included), he’s every bit a Steve Jobs or Elon Musk: a thought leader, provocateur, and deeply hands-on engineer. Earlier this year on Lex Fridman’s podcast, he argued that AWS us-east-1 breaks the original DARPA vision of a distributed internet, warning that we’ve recreated central points of failure.  
DHH has well-documented leading his company out of the cloud, went self-hosted, saved a ton of money — and as he noted in a video this week, 37signals wasn’t affected by the AWS outage.  
That said… I don’t think every company can follow that model. Some tech companies maybe. Most non-tech companies? Probably not.  
I’ve spent much of my career in IT roles for non-tech orgs — manufacturing, healthcare, life sciences — where IT was a cost center, not a core competency. (In addition to being in these orgs, I have also networked with many others in similar orgs.) Many of these orgs have long since outsourced infrastructure and operations to the lowest bidder. At best, they are the "Great Value" brand of IT, often less experienced, incentivized to “keep the lights on,” not to innovate. They can’t (and shouldn’t) try to replicate cloud-level resilience.  
Even many tech companies would struggle. While tech companies hire bright minds to engineer their products, many still outsource internal infrastructure and ops teams, and thus don't operate significantly different than their non-tech counterparts.  
Based on my career anecdotes, the “old world” of local and self-hosted data centers had far more frequent failures — just smaller ones (in that an outage only affects you, not a great swath of the internet). Notable fails include:

- Hardware failures
- Bad patch knocks out production
- Backhoe cuts a fiber line
- Improperly installed / configured hardware
- Painter tapes over the emergency power shutoff and takes everything down
- A script that is supposed to update every AD server object and instead deletes every object
- Power goes out, generator fails
- A car crashes into the power pole feeding the data center
- HVAC outage and equipment overheating
- Did I mention hardware failures? (Of course I did, but those happen a lot!)

These happened constantly. Local, painful, but rarely newsworthy.  
That’s the trade-off: the cloud concentrates both resilience and risk.  
When it fails, it fails big - but it fails less often.  
So, should you put all your eggs in one basket?  
Maybe - if that basket is stronger, better guarded, and has fewer backhoes nearby.
