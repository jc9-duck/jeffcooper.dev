---
title: "What Your Browser Says Behind Your Back (Part 3)"
date: 2025-08-04
tags: [security, surveillance]
summary: "How browser fingerprinting combines small signals into a unique ID, and why it is hard to avoid."
canonical_url: https://www.linkedin.com/pulse/what-your-browser-says-behind-back-part-3-jeff-cooper-rsgbc
source: linkedin
---
![What Your Browser Says Behind Your Back (Part 3)](/img/what-your-browser-says-behind-your-back-part-3/hero.jpg)

### The Silent Tracker: Browser Fingerprints

In Part 1, I introduced the idea that your browser reveals a surprising amount of information the moment you visit a website—no cookies, no downloads, no user input. Just by showing up.

In Part 2, we explored how this data can actually be used for good: improving user experience, tailoring content, and ensuring compliance.

But not all uses are this benign.

While browser data can help, it can also hurt—especially when it’s stitched together into something far more persistent and powerful: the **browser fingerprint**.

* * *

### What Is Browser Fingerprinting?

> "Browser fingerprinting is the act of inspecting browser behaviors and features in an attempt to differentiate and track individual users....All browser fingerprinting issues arise from one of four primary sources: end-user configuration details, device and hardware characteristics, operating system vendor and version differences, and browser vendor and version differences. Additionally, user behavior itself provides one more source of potential fingerprinting." — [Tor Project Design Docs](https://2019.www.torproject.org/projects/torbrowser/design/#fingerprinting-linkability)

Simply put, browser fingerprinting builds a profile of your device and software environment based on:

-   Browser type and version
    
-   Operating system and settings
    
-   Hardware details (screen size, installed fonts, audio and canvas rendering)
    
-   Extensions, languages, and how your browser renders certain elements
    

And here’s the key distinction:

**This is not a cookie.** You don’t download anything. You don’t click “accept.” You don’t even know it’s happening.

> "Browser fingerprinting is a technique used to uniquely identify a user’s device based on the attributes of their web browser and its environment. Unlike cookies, which rely on storing data on your device, fingerprinting collects information from your browser and operating system to create a unique identifier. This identifier can be used to track your online activities across different websites, even if you delete cookies or use incognito mode." — [Cyberly.org](http://Cyberly.org)

What makes this so powerful—and dangerous—is that the fingerprint can persist across sessions and websites. Advertisers and surveillance firms can identify and follow you online, even if you're actively trying to avoid it.

* * *

### Legitimate Uses of Fingerprinting

To be fair, fingerprinting isn’t inherently malicious.

Consider your bank. You log in from your usual laptop—no problem. But if you try from a different device in another country, the site might say:

> “This looks like a new device. Please verify your identity.”

That’s fingerprinting. And in this context, it’s doing its job.

Fraud detection, bot mitigation, and multi-factor authentication are all legitimate, privacy-respecting uses of fingerprinting—_when handled transparently and ethically_.

* * *

### But It's Often Abused

The same tool used to protect your accounts can be repurposed to track you across the web—without your consent or awareness.

When I visited [amiunique.org](http://amiunique.org) using Firefox on my main machine, the result was:

> “Yes! You are unique among the 4,187,869 fingerprints in our entire dataset.”

That means I can be uniquely identified. Not just on that site—but potentially across many.

Even when I tried using the **Tor Browser** on a different machine, it still flagged me as unique. (Tor tries hard to make all users look the same, but uniqueness can still leak through.)

Notably, Brave browser displays that fingerprint randomization is in effect, meaning traditional tracking mechanisms won’t work. This adds a protective layer that disrupts persistent tracking attempts and makes fingerprinting significantly less reliable.

* * *

### Can You Stop Fingerprinting?

Yes—but at a cost.

**Brave** is widely regarded as one of the best browsers for reducing fingerprintability. It uses randomization techniques like canvas spoofing and user-agent rotation to break traditional fingerprinting.

It doesn’t make you invisible—determined trackers may still detect patterns—but it significantly raises the difficulty.

Fingerprinting typically relies on **JavaScript**. Disabling JavaScript makes fingerprinting much harder—but also breaks much of the modern web. Login forms, navigation menus, and other interactive features often stop working.

In other words: you can’t meaningfully browse today’s web _and_ be entirely fingerprint-proof—unless you're willing to make major usability sacrifices.

* * *

### Which Browsers Are Better?

Some browsers work harder than others to protect your fingerprint surface:

-   **Brave**: Built with privacy in mind. It actively randomizes fingerprint characteristics and blocks common tracking techniques.
    
-   **Firefox**: My personal go-to. Offers Enhanced Tracking Protection and several fingerprinting countermeasures.
    
-   **Safari**: Implements fingerprinting defenses and limits tracking through its Intelligent Tracking Prevention system.
    

Then there’s **Chrome**.

To be fair, Chrome has pushed web standards forward. It's fast, polished, and has driven innovation.

But we can’t ignore the trade-off: Chrome is an ad company’s browser. Google’s business model depends on collecting data to optimize advertising.

It’s like someone building beautiful, fast highways—not out of goodwill, but because they want more people to visit _their_ shopping mall.

* * *

### Coming Up Next

In Part 4, we’ll explore what you can do to limit or disrupt fingerprinting. We’ll look at tools, settings, and techniques that offer a balance between privacy and usability.

Stay aware, Jeff

* * *

### Footnote

In addition to the links referenced in the article, my initial interest started several months ago when a colleague showed me [https://coveryourtracks.eff.org/](https://coveryourtracks.eff.org/) — I built my site and conducted research based on this tool. EFF also has a great write-up here: [https://coveryourtracks.eff.org/learn](https://coveryourtracks.eff.org/learn)
