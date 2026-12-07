---
title: "The URL in Your Browser Is Not the Whole Application"
date: 2026-10-30
tags: [security, architecture]
summary: "Why policies by hostname miss the CDN, API and third-party domains behind an app, and how to map them first."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7521954664494444544
source: linkedin
---
The URL in your browser is probably not the complete application.

One friendly hostname in the address bar. A dozen services behind it. When you open a modern web app, the address bar shows something like app.company.com, but the page is stitched together from many sources, often through microservices. Static content may come from a CDN. APIs answer from separate hostnames. Files may sit in an AWS S3 bucket, which can carry an amazonaws.com name that looks nothing like your corporate domain. Redirects can send the browser to hosts the user never sees.

Good engineering can put your own DNS names in front of the CDN and the bucket, which keeps them inside your domain. Some teams do. Many don’t, and you rarely know which until you look.

Third parties join in too. An eCommerce payment portal may call a payment gateway, a tax calculation endpoint, and a shipping calculator to work out cost. Each is a separate service, often on a domain you don’t control.

That matters if you govern application or web services security by FQDN. If you apply DLP or other policies, such as ingress or egress rules and TLS inspection policies, to a single hostname, you are assuming everything the app does falls under it. Even a wildcard like \*.company.com, which is not a best practice, doesn’t close the gap. Those other endpoints often sit outside your domain entirely, and many companies run multiple domains that serve different content. Under a default-allow posture, any FQDN your policy doesn’t know about can bypass the controls you set out to enforce. Under default-deny, it breaks the app instead. The policy looks complete on paper. Without a thorough investigation, you won’t see the gaps.

The fix is to map the application before you write the policy. Capture a HAR file in your browser’s dev tools and review every host the page contacts, including redirect chains. Run a proxy like Charles and watch the traffic as a user would generate it. If you already run zero trust or proxy tooling, pull the logs and see what it observed. In each case, ask the same question: where does this app send data, and where does it pull data from?

Then build policy from that map, not from the URL. One capture is only a snapshot. What an app calls can vary by user role, region, and release, so capture across those variations and again after significant changes. Treat the map as a living inventory.

An FQDN is a label, not a boundary. How are you validating that your policies cover everything an application actually touches?

Opinions are my own.
