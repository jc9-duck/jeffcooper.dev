---
title: "Technogeopolitical: North Korea, Iran, Russia"
date: 2024-10-07
tags: [technogeopolitical]
summary: "How to design systems and controls for sanctioned or restricted countries, and what compliance and attack-surface choices follow."
canonical_url: https://medium.com/@jeffcoop9/technogeopolitical-north-korea-iran-russia-7802805e184e
source: medium
---
![Technogeopolitical: North Korea, Iran, Russia](/img/technogeopolitical-north-korea-iran-russia/8ad84-kvktxwjlda1jkzga.jpeg)

Technogeopolitical: North Korea, Iran, Russia

In this post, I address the technogeopolitical aspects of system architectures and security when dealing with countries that are under sanctions or have restrictions that limit or prevent business access to/from them.

As a reminder, this is part of a “Technogeopolitical” series of posts, which focus on the technical implications of geopolitical situations, rather than political stances or positions. [Technogeopolitical Series](https://medium.com/@jeffcoop9/technogeopolitial-1267cb5d3a0a)

**Caveat**: The approaches described here address scenarios where the actual source or destination IP address is registered to a given country. There are situations these approaches do not cover — for instance, when an actor in one country routes their traffic through another country to mask their origin (e.g., using a VPN to connect from one country to a VPN server in another country). While blocking/limiting by country IP address does not eliminate all risks, it significantly reduces the attack surface and helps demonstrate regulatory and compliance controls.

**Sanctioned Countries**

When addressing countries like North Korea and Iran, the technical solution is straightforward: block all traffic. Layer 4 and Layer 7 firewalls can be configured to block all ingress activity from these countries. Many products provide managed country lists for easy configuration. If not, you can manually define them — for example, you can find North Korea (Democratic People’s Republic of Korea) \[[here](https://lite.ip2location.com/korea-%28democratic-peoples-republic-of%29-ip-address-ranges)\][,](https://lite.ip2location.com/korea-%28democratic-peoples-republic-of%29-ip-address-ranges%29,) and Iran (Islamic Republic of Iran) \[[here](https://lite.ip2location.com/iran-%28islamic-republic-of%29-ip-address-ranges)\][.](https://lite.ip2location.com/iran-%28islamic-republic-of%29-ip-address-ranges%29.)

The same applies for egress: many network tools and services offer capabilities to block entire countries. This may be available out of the box or can be implemented by defining destination addresses from managed lists. Blocking traffic to or from these countries should be relatively straightforward and easy to implement.

**Countries with Partial Restrictions: Russia**

Many Western companies were doing business with Russia before the invasion of Ukraine on February 24, 2022. In response, many companies revised their policies, and while some completely pulled out, others maintained some level of reduced operation. For example, a company that sold hardware or software to a Russian entity may still need to honor an existing maintenance agreement, necessitating some degree of communication.

From a technical standpoint, a blanket block on all traffic to and from Russia may not be suitable in these cases. Instead, a more nuanced approach is required:

_Ingress Controls:_  
Consider an “allow list” approach. Define a specific list of IP addresses and/or URLs for what is considered legitimate business traffic. For instance, if you have ongoing business relations with Acme Russia, can you identify Acme Russia’s IP addresses for legitimate traffic? Can you explicitly allow their web properties (e.g., acme.ru)?  
In this case, you might implement two ingress rules:  
 — Rule 1: Allow only approved IP addresses and/or URLs to ingress.  
 — Rule 2: Block all other traffic from Russia.

_Egress Controls:_  
Similarly, use “allow listing” but also incorporate identity controls. Identify all destination IP addresses and/or URLs associated with legitimate Russian business. Determine which employees need to access these destinations; it’s likely only a subset of the organization.  
In this case, you would also have two egress rules:  
 — Rule 1: Allow only approved IP addresses and/or URLs, and restrict access to only authorized users.  
 — Rule 2: Block all other egress traffic to Russia.

As business requirements change — such as new IP addresses/URLs needing access, or changes in staff requiring access — this approach requires ongoing maintenance. However, it offers a viable alternative to complete blocking or unrestricted traffic, helping improve your security posture and meet regulatory and compliance requirements.

**Conclusion**

These approaches, while not exhaustive, offer practical ways to address the challenges of interacting with sanctioned or restricted countries. Implementing tailored controls can help demonstrate compliance, reduce attack surfaces, and address specific business needs.

As always, I look forward to your feedback and hearing how you are addressing these challenges in your own environments.
