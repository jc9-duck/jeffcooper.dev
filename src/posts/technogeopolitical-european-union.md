---
title: "Technogeopolitical: European Union"
date: 2024-10-11
tags: [technogeopolitical]
summary: "How GDPR affects where EU data is stored and accessed, and why a legal and compliance review matters for architecture."
canonical_url: https://medium.com/@jeffcoop9/technogeopolitical-european-union-6f6f2e8eacad
source: medium
---
![Technogeopolitical: European Union](/img/technogeopolitical-european-union/zpupj8bf8ulg566lzqzig.jpeg)

Technogeopolitical: European Union

The next topic in my series on Technogeopolitics focuses on the European Union, specifically privacy differences under the EU’s General Data Protection Regulation ([GDPR](https://gdpr-info.eu/)).

First, this is not legal or compliance advice — rather, this is my perspective on patterns I have seen while working through systems and addressing EU/GDPR requirements. For your company and use case, ensure you speak with your legal and compliance teams.

Data Storage and Access Within/Outside the Region

Often, an interpretation is made that EU citizen data must reside in an EU datacenter. In this case, you will likely select a cloud service provider (CSP) that offers services within an EU country. For high availability and disaster recovery, this means you will want to find a CSP that offers at least two regions within the EU to support these needs.

For applications where all data processing happens in the EU, data storage becomes straightforward. However, if processing takes place outside the EU, logic must be implemented to segment EU citizen data from non-EU data, ensuring EU data is stored in EU locations.

Additionally, CSPs offer controls and guidance specific to GDPR, so you don’t have to reinvent the wheel. For example, see AWS’s [GDPR compliance blog.](https://aws.amazon.com/blogs/security/the-aws-shared-responsibility-model-and-gdpr/)

TLS Inspection and Privacy Concerns

One more contentious issue I have encountered is Transport Layer Security (TLS) packet inspection.

What is TLS Inspection?

The original HTTP protocol was unencrypted, which meant that data sent between browsers and web servers was in clear text — vulnerable to third-party interception or “man-in-the-middle” (MITM) attacks. Encryption was introduced to counteract this, first as Secure Sockets Layer (SSL) and later as Transport Layer Security (TLS). When you navigate to a site with HTTPS (note the “S” and lock icon), the traffic is encrypted.

While encrypted traffic is generally good, it presents challenges in enterprise settings for cybersecurity and data protection controls.

Cybersecurity Controls

Encryption isn’t just used for legitimate purposes — malicious actors also use it to deliver threats like ransomware, malware, or data exfiltration tools. If encrypted traffic passes through corporate firewalls without inspection, these threats can easily reach endpoints.

TLS inspection helps mitigate this risk. In Secure Access Service Edge (SASE) or Secure Web Gateway (SWG) environments, a client establishes a secure connection with the SASE/SWG endpoint. The service then decrypts and inspects the traffic, often scanning for malicious software or performing Data Loss Prevention (DLP) checks (e.g., scanning for document labels, dictionary terms, or regex patterns). Policy actions such as sandboxing malicious content, scanning attachments, or blocking uninspected password-protected files are applied accordingly.

Privacy Implications Under GDPR

There are two key privacy issues related to TLS inspection in the context of the EU:

1\. Should Content Be Inspected in the First Place?

Yes, inspection is often essential for protecting both corporate assets and individuals. Consider phishing or malware — these attacks can impact the user as much as the company. Many people mix personal and work data on corporate devices, blurring the line between corporate and personal safety. Just as physical security guards help protect people in a building, IT security teams need to protect both digital assets and the people behind them.

2\. What Actions Should Be Taken if Content is Discovered?

This question becomes tricky. TLS inspection is performed by machines, not humans, and many SASE/SWG products do not store the data they inspect. However, if DLP or malware detection leads to content being exported to external storage (e.g., corporate Dropbox), it raises privacy concerns. For example, if an EU citizen’s personal email containing Personally Identifiable Information (PII) is blocked, should a human investigate further?

Under GDPR, my recommendation is that such situations be handled by allowing the system to take automated action (e.g., block), but not store or investigate personal data. In practice, this may mean separate rules for EU and non-EU citizens. For instance, if a US-based subject triggers a DLP rule, the content might be captured and investigated, but for an EU citizen, that might not be appropriate.

As always, it is crucial to work with your company’s legal and compliance teams to ensure adherence to GDPR while maintaining effective cybersecurity.

How are you addressing this? As always, look forward to your comments and feedback.
