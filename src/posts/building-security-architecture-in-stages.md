---
title: "Building Security Architecture in Stages"
date: 2024-12-12
tags: [security, architecture]
featured: 2
summary: "How to deliver a full security architecture in small steps when releases are fast, using the analogy of adding a second story to a house."
description: "Recently, I was discussing security architecture with a DevSecOps engineer who asked: “How can we implement a comprehensive security…"
canonical_url: https://medium.com/@jeffcoop9/building-security-architecture-in-stages-d0c403fc73e3
source: medium
---
![Building Security Architecture in Stages](/img/building-security-architecture-in-stages/qf5rdncwmzvce1iuqo0ksg.jpeg)

Recently, I was discussing security architecture with a DevSecOps engineer who asked: “How can we implement a comprehensive security architecture when our release cycles are so rapid?” It’s a great question, and one that gets to the heart of modern software delivery challenges. The short answer is that you design the end state — your dream blueprint — but deliver it iteratively in smaller, manageable increments tied to your platform releases. This is a classic “current state, future state, and interim state” approach. I first came across this concept when reviewing The Open Group Architecture Framework (TOGAF), and it has influenced my thinking over various projects of this nature.

Visualizing the Architecture Challenge Through a House Renovation

Imagine you have a cozy 1,600-square-foot single-story home: 3 bedrooms, 2.5 bathrooms, a living room, kitchen, and laundry room. Now you want to add a second story of about 1,000 square feet that includes 2 new bedrooms, a bathroom, and a loft. The twist? You need one bedroom ready in 2 months, the second in another 2 months, and finally the bathroom and loft after 2 more months. In other words, you need to incrementally build your new space while continuing to live in the house.

You can’t just snap a complete second story onto the existing structure. You need to break down the project into logical phases. First, you’ll prepare the structural supports, then frame the rooms, run the electrical and plumbing, and so forth. At some points, the work on the second story will even require changes to the first floor — like adding a new stairway.

Translating the House Analogy into Security Architecture

This isn’t so different from how we need to think about security architecture. Consider your current state as the single-story “house”: perhaps you have some basic security controls, network segmentation, and rudimentary identity and access management (IAM). Your future state (the two-story home) might be a fully integrated zero-trust model with advanced threat detection, dynamic access controls, and robust data encryption.

But you can’t just deploy the entire end-state security architecture in one go, especially when your development teams are shipping new features every week or month. Instead, you need an incremental approach:

1.Define the Final Blueprint (Future State):  
 Just as an architect draws detailed plans for the completed two-story home, you must outline what your ideal security architecture looks like. This includes deciding on the right combination of IAM, compute security, network controls, data encryption, logging and monitoring solutions — everything that forms the foundation of a robust security posture.

From a security architecture perspective, there are two approaches. One is to address your most critical risk items first. The alternate is to address the easy “low hanging fruit” part first. While the “low hanging fruit” is attractive, I recommend addressing the most critical risk areas. Often, you may be able to reduce overall risk by addressing the most critical risk. A few considerations are first addressing risk with public exposure, weak Identity and Access Management practices, any known areas of lateral movement, and vulnerable systems (particularly where a simple patch may only be required).

2\. Assess the Current Structure (Current State):  
 Understand the “house” you have today. Which security measures are already in place? What technologies and frameworks are you using? Identify what can remain and what needs strengthening or reconfiguring before you begin to scale.

3\. Plan Incremental Additions (Interim States):  
 Break down the journey into increments. Maybe in the next release cycle, you introduce a stronger IAM solution for one part of the application. For example, initially, it may be easier to implement IAM controls for the “people”. e.g. instead of using long-term credentials, have them adopt short-term credentials (e.g. for AWS hosted workloads, leverage temporarily assuming roles to perform a function rather than username/password or SSH keys). Then look to move on to system components. For example, instead of embedding API keys directly in systems, configure them in something like AWS Secrets Manager and have them programmatically called and injected. After that, you add improved network segmentation and monitoring. Later still, you integrate advanced encryption and anomaly detection. Each iteration should be planned so that you continue to leverage the existing environment while progressively adding new layers of protection.

4\. Enable Early Partial Use:  
 Just like needing that first new bedroom ready in two months, you might start by implementing a critical security control that can be partially used right away. Perhaps this involves securing one specific environment or microservice first, ensuring that it’s stable and delivers immediate value without waiting for every component of the final solution to be finished.

5\. Account for Dependencies and Integration Points:  
 Adding a second story requires a staircase, which affects the original floor layout. Similarly, implementing a new network segmentation layer or integrating a new identity solution might require reworking existing code, workflows, or infrastructure. For example, if you have a large “flat” subnet in your cloud environment, this may mean breaking down this large subnet (e.g. a /21) into smaller networks (e.g. eight /24) in order to better segment network traffic. This means the “existing” part of the system needs to be altered in order to fit the “new” part of the system, like adding a new staircase will take up floor space from the original 1600 square foot floor. Anticipate these downstream effects to ensure smooth interim transitions.

Note the challenges while performing steps 3 and 4. In addition to incrementally introducing new parts of the architecture, we cannot advisedly affect the existing architecture. In the house analogy, it would be a major setback that while adding a new room to the second story, the entire roof collapsed, or if that area during building was not properly protected from the elements, that unintended damage to the original part of the house occurred. Likewise, we must carefully plan how to integrate new system components.

To understand the impacts, consider a dependency mapping exercise. What connects to what and how? Consider walking through how identity processes should flow and how networking should work across the environment. What components are touched or affected? Will those components be affected by the change in this release? Will they be affected by a change in a future release?

Also, there are some things that can somewhat be “gracefully” added while others cannot. When building and framing the second floor, yes, there will be some noise, but in general not impactful to the main living area. However, when it comes time to extend the plumbing or electrical to the new floor, this may require temporarily turning off the water or the power to the entire house. Likewise, some changes can be incrementally made while some do create more of a disruptive change. You’ll need to identify these and carefully plan for them. In the case of an electrical or water outage, we would want to plan the day in advance, the time, make sure the electric or water is not needed.

There is one more consideration. Say for example the original house heating and air system is only rated for the original 1600 square feet. This means that to add an additional 1000 square feet, a new heating and air unit needs to be added. Note while we are building our new security architecture, we may run across components like this. Perhaps a simple logging and monitoring solution used today is fine for its use, but when we configure the environment for full logging, monitoring, and alerting, a new component will need to be installed — there is no feasible upgrade or scaling of the existing.

In the logging and monitoring solution specific scenario, consider if there are specifications and limits to how much the existing solution can handle. Is there an input constraint? Is there a storage constraint? Does more logging data create longer query time? Likewise, consider how much new and additional data will need to be logged, monitored, automated alerts built, etc.

The Bottom Line

This is about starting with the end in mind. Effective security architecture is not about achieving instant perfection; it is about intentional evolution. By defining a clear future state, acknowledging the current constraints, and planning for logical increments, you enable continuous improvement without halting progress. Much like adding that second story to your home in stages, you’ll end up with a secure, resilient environment that meets your needs today and adapts seamlessly to the demands of tomorrow.
