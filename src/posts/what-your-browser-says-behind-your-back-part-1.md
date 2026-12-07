---
title: "What Your Browser Says Behind Your Back (Part 1)"
date: 2025-07-30
tags: [security, surveillance]
summary: "What a website can learn about you the moment you visit, with no cookies or login, shown through a demo site I built."
canonical_url: https://www.linkedin.com/pulse/what-your-browser-says-behind-back-part-1-jeff-cooper-eypkc
source: linkedin
---
![What Your Browser Says Behind Your Back (Part 1)](/img/what-your-browser-says-behind-your-back-part-1/hero.jpg)

### You just visited a site. No cookies, no login. And yet, they already know your zip code.

* * *

### Introduction

When you visit a website—no cookies accepted, no downloads, no login, and no extensions running—your browser is still talking. Loudly.

Curious about what exactly a site could discover without my explicit consent, I decided to find out the hard way: by building one.

As a cybersecurity architect, I wanted to explore this firsthand. If you're curious too, try it yourself: 👉 [https://browsertracker.orangepenguinconsulting.com/](https://browsertracker.orangepenguinconsulting.com/)

For this site, I'm not asking you to input any personal information. However, I am capturing and logging browser data to continue illustrating how you can be tracked and profiled—even without accepting cookies or downloading anything. This is strictly for research and educational purposes. The goal is to transparently demonstrate how easily site operators can target you using data your browser gives away by default.

When I tested my own browser, I realized it had silently handed over more than I ever gave a stranger in a coffee shop conversation.

At its simplest, here’s how it works: when you visit the site, a JavaScript snippet collects available browser data—such as your user agent, screen size, and plugin list—and sends it to the OpenAI API. There, a ChatGPT model interprets that data and makes reasonable inferences about your likely demographics, device usage, and behavior. In a future post, I’ll break down the technical design and implementation.

* * *

### TL;DR: What Your Browser Gives Away

Even without any cookies or downloads, your browser typically reveals:

-   **IP address**: Can infer your city, state, country, and sometimes even your latitude and longitude.
    
-   **Device details**: Browser name and version, operating system, screen size, touch capability, and device type (mobile or desktop).
    
-   **Installed plug-ins**: These can hint at the tools you use or the industries you work in.
    
-   **Browser fingerprint**: A probabilistic or deterministic combination of the above that can be used to track you across sessions and websites.
    

This information is typically gathered using JavaScript, HTTP headers, and other passive techniques during the initial page load.

* * *

### Why It Matters

Individually, these may seem like harmless data points. But when combined, they become surprisingly powerful. Consider how they might be used to:

-   Estimate your **age** (based on device type, screen resolution, and browser version)
    
-   Infer your **income** (based on IP geolocation, device model, and plugin usage)
    
-   Guess your **race or education level** (by correlating IP-based location data with census and public datasets—with varying degrees of accuracy)
    

This type of passive tracking is increasingly leveraged in:

-   **Ad tech** to build shadow profiles
    
-   **Cybersecurity** for device fingerprinting
    
-   **Marketing** for demographic targeting
    
-   **Surveillance capitalism**, plain and simple
    

**And the kicker?**

**You never opted in.**

* * *

### What’s Next

In Part 2, I’ll dive deeper into how browser fingerprinting works, what makes it robust, and how much of your identity can be inferred without ever asking your name.

If you want to know how to protect yourself, follow or subscribe—because Part 2 will show how the fingerprinting works and how to fight back.

Let me know in the comments what surprised you most. And feel free to test your own browser.

Stay private, **Jeff**
