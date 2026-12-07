---
title: "AWS drone attack - your DR plan wasn't written for this"
date: 2026-03-06
tags: [cloud, security, architecture]
summary: "After drone strikes on AWS data centers in the Middle East, why disaster recovery plans built for outages and storms need rethinking."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7435741895206584320
source: linkedin
---
Yesterday we talked about what happened. Today I want to talk about what you do about it - because the DR conversation this week has been anything but ordinary.

On Sunday, March 2, Iranian drones directly struck two AWS data centers in the UAE and damaged a third facility in Bahrain - all still offline days later. Structural damage. Power loss. Water damage from fire suppression.

This is the first known military strike on a hyperscaler's infrastructure. Ever.

Every DR playbook I've ever reviewed assumed one of a few failure modes: a bad change, a race condition, an expired cert, a once-in-a-decade storm, a ransomware hit. The threat model was vendor error, weather, or a bad actor in the network. Not ordnance from above.

"Do nothing" DR - where you trust the vendor SLA to recover your lower-criticality workloads - is a rational, defensible strategy. DR isn't free. Multi-region isn't free. Cost-justifying it for every workload is the right discipline.

But that calculus just changed.

Here's what makes this particularly sharp: organizations running UAE workloads would naturally have paired Bahrain as their failover target - same way you'd pair us-east-1 with us-east-2. Logical. Proximity-based. Reasonable. Except both regions went down simultaneously. Customers who tried to execute that plan hit a wall - capacity constraints, logistics issues, and an AWS advisory essentially saying get out of the Middle East, now.

Then there's the insurance angle. Many commercial policies exclude acts of war and terrorism. Whether this incident qualifies is a legal and actuarial question that will be argued for years - but organizations assuming their business interruption coverage kicks in should probably read the fine print before the lawyers do.

This isn't a vendor failure story. It's a geopolitics-meets-infrastructure story. And it raises a question I don't think the industry has seriously modeled: what's the threat probability for Oregon? Virginia? Ohio? Singapore?

For now, I expect most affected companies will treat this as a once-in-a-generation event, migrate what they can, and not fundamentally rethink global architecture. But I'm not sure that's the right call anymore.

What's your take - does this change your DR calculus, or is the Middle East just an accepted risk tier now (perhaps more so than it was before)?
