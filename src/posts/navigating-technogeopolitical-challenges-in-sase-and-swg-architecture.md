---
title: "Navigating Technogeopolitical Challenges in SASE and SWG Architecture"
date: 2024-10-04
tags: [technogeopolitical, security, architecture]
featured: 9
summary: "How routing traffic through another country affects the design of a global SASE or secure web gateway."
canonical_url: https://www.linkedin.com/pulse/navigating-technogeopolitical-challenges-sase-swg-jeff-cooper-ddb7c
source: linkedin
---
![Navigating Technogeopolitical Challenges in SASE and SWG Architecture](/img/navigating-technogeopolitical-challenges-in-sase-and-swg-architecture/hero.jpg)

Let's talk about something that's not inherently political, but gets shaped by politics: routing through another country. I'm going to make up a term for this—"technogeopolitical"—which I define as _the technical decisions one has to make when accounting for geographical and political influences that create less-than-ideal situations for system architecture._

Last week, I discussed the challenges of developing a global solution involving access to and from China. Today, I want to dive into the complexities of routing to or from a given country, particularly within Secure Access Service Edge (SASE) or Secure Web Gateway (SWG) platforms.

SASE and SWG Traffic Flow

In SASE/SWG environments, when an end-user device sends an internet-bound request, instead of simply going through the local ISP to the destination, the traffic is routed through a cloud-based SASE/SWG environment. Providers often use algorithms to determine the least-latent path for the connection before brokering it. The faster the provider can transition your traffic from the public internet to their backbone, the better the performance they can provide—a win for both performance and customer satisfaction.

These SASE/SWG platforms also act as Policy Enforcement Points (PEPs). After applying security policies, they either allow traffic to continue to its destination or deny it. Return traffic undergoes a similar inspection before reaching the end user.

Key Security Actions

Within this environment, several key security processes take place, including:

\- **Domain Name System (DNS) Resolution**: The SASE/SWG has visibility into both the source and intended destination of the traffic.

\- **Firewall Decisions**: Traffic can be allowed or denied based on factors like source, destination, user, port, and protocol.

\- **Web Inspection**: SSL decryption allows for deeper inspection, including:

\- Establishing a secure connection from the client to the SASE/SWG.

\- Terminating and decrypting the secure connection to inspect packet contents.

\- Applying policies to detect malicious content, block dangerous attachments, or prevent sensitive company data from leaving the network.

The Technogeopolitical Challenge

Now, imagine your company operates across the Middle East, where hostilities between countries complicate the situation. You might have users, customers, or partners in multiple countries that do not want their traffic routed through a hostile neighboring country.

The concern is this: where is your "secure" content being decrypted and inspected? Even with a reputable vendor, there can be fears about state or non-state actors gaining access, as we saw with the NSA's PRISM and MUSCULAR programs. This risk adds a technogeopolitical element to what is otherwise a technical decision.

Potential Solutions

So, what options do you have? While specifics vary by vendor, the default behavior of these platforms is to choose the least latent PEP endpoint. If this endpoint happens to be in a country you'd rather avoid, you can implement a Proxy Auto-Configuration (PAC) file to specify which PEP connections are permissible.

Pros and Cons of This Approach

\- **Pros**: You can prevent traffic from being routed through certain countries while still allowing for dynamic failover.

\- **Cons**: Introducing static configurations takes away the system's ability to dynamically discover, fail over, and recover—potentially compromising resilience.

\### The Bottom Line

Technogeopolitical challenges are inevitable when operating globally. It's crucial to understand the trade-offs between performance, security, and compliance when making these decisions. Additionally, educating your user base on these complexities can help them better understand why certain routing decisions are necessary.

Have you encountered these kinds of challenges in your SASE/SWG implementations? I'd love to hear how you've navigated these waters.
