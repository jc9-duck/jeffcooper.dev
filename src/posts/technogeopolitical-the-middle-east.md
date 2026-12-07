---
title: "Technogeopolitical: The Middle East"
date: 2024-10-06
tags: [technogeopolitical]
summary: "How geopolitical events change traffic routing in SASE and secure web gateway designs, and what architects need to plan for."
description: "Last week, I discussed the challenges of developing a global solution involving access to and from China. Today, I want to dive into the…"
canonical_url: https://medium.com/@jeffcoop9/technogeopolitical-the-middle-east-5b32a598baf5
source: medium
---
![Technogeopolitical: The Middle East](/img/technogeopolitical-the-middle-east/ccad0avpqqtntfn6lz-zng.png)

Last week, I discussed the challenges of developing a global solution involving access to and from China. Today, I want to dive into the complexities of routing to or from a given country, particularly within Secure Access Service Edge (SASE) or Secure Web Gateway (SWG) platforms. And the recent events and concerns from the Middle East inspired this. Note as always, this is not about politics, but the technical ramifications architects must addressed based on world geopolitical events.

SASE and SWG Traffic Flow

In SASE/SWG environments, when an end-user device sends an internet-bound request, instead of simply going through the local ISP to the destination, the traffic is routed through a cloud-based SASE/SWG environment. Providers often use algorithms to determine the least-latent path for the connection before brokering it. The faster the provider can transition your traffic from the public internet to their backbone, the better the performance they can provide — a win for both performance and customer satisfaction.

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

The concern is this: where is your “secure” content being decrypted and inspected? Even with a reputable vendor, there can be fears about state or non-state actors gaining access, as we saw with the NSA’s PRISM and MUSCULAR programs. This risk adds a technogeopolitical element to what is otherwise a technical decision.

Potential Solutions

So, what options do you have? While specifics vary by vendor, the default behavior of these platforms is to choose the least latent PEP endpoint. If this endpoint happens to be in a country you’d rather avoid, you can implement a Proxy Auto-Configuration (PAC) file to specify which PEP connections are permissible.

Pros and Cons of This Approach

\- **Pros**: You can prevent traffic from being routed through certain countries while still allowing for dynamic failover.

-   **Cons**: Introducing static configurations takes away the system’s ability to dynamically discover, fail over, and recover — potentially compromising resilience.

The Bottom Line

Technogeopolitical challenges are inevitable when operating globally. It’s crucial to understand the trade-offs between performance, security, and compliance when making these decisions. Additionally, educating your user base on these complexities can help them better understand why certain routing decisions are necessary.

Have you encountered these kinds of challenges in your SASE/SWG implementations? I’d love to hear how you’ve navigated these waters.
