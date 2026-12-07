---
title: "Zero Trust and Third-Party Workloads"
date: 2026-09-19
tags: [security]
summary: "Why Zero Trust's workload pillar breaks when third-party agentic platforms act on a user's behalf with no pre-registered identity."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7507095658365931520
source: linkedin
---
Zero Trust already has a pillar for workloads. It assumes someone baked the trust in ahead of time.  
Third-party agentic platforms break that assumption.  
The old pattern works because you own the image and the pipeline. A laptop gets enrolled. A server gets a connector baked in. Something, or someone, registers the thing before it ever asks for access.  
Now picture an agent running on someone else's platform, opening a pull request, updating a Jira ticket, or dropping a report into SharePoint or Google Drive, all on a user's behalf. It's not routing a request through your laptop. It's simulating you, doing the work you'd do, with the access you have, and it can do that at two in the morning while you're asleep and your laptop is closed in a bag. You don't own that image. You don't control the pipeline. No one pre-baked a connector, because you were never in a position to. What does it enroll into?  
Nothing. And this isn't one vendor's gap. Microsoft's own Conditional Access docs say agent sessions in cloud infrastructure may not provide device compliance signals, and tell admins to scope around endpoint-based sessions only. Okta's Device Assurance model runs on the same premise, a registered device to evaluate. Vendors acknowledge this and are moving to close it. But the tech, agents that spin up and act without anyone provisioning them in advance, is outpacing the ecosystem built to govern it.  
"Just run it on our managed image" works if you're self-hosting. It stops being an option the moment the provider owns the compute, and most enterprises are Windows and Mac shops trying to retrofit a policy for a Linux world with dozens of distros. That's not a fix, it's a full-time program most teams don't have.  
The closest thing to a real answer is attestation, the workload cryptographically proving what it is the moment it spins up, rather than checking in and reporting healthy. SPIFFE has done a version of this for backend workloads for years. Extending it to agentic platforms you don't control is still early, and I haven't found anyone who's actually closed this gap yet.  
So I'll ask honestly: has anyone actually solved this, or is everyone just quietly excluding it from their policies and hoping nobody notices?  
Opinions are my own.
