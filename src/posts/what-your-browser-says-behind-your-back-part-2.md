---
title: "What Your Browser Says Behind Your Back (Part 2)"
date: 2025-07-31
tags: [security, surveillance]
summary: "The ethical and practical uses of browser data, such as user experience, compliance and localization."
canonical_url: https://www.linkedin.com/pulse/what-your-browser-says-behind-back-part-2-jeff-cooper-gqlzc
source: linkedin
---
![What Your Browser Says Behind Your Back (Part 2)](/img/what-your-browser-says-behind-your-back-part-2/hero.jpg)

### Not All Tracking is Bad: Ethical and Practical Uses of Browser Data

In Part 1, I introduced what a website can learn from your browser the moment you visit—no cookies, no downloads, no form submissions. Just visiting.

If you missed it, here’s the project I built to demonstrate this in action: 👉 [https://browsertracker.orangepenguinconsulting.com/](https://browsertracker.orangepenguinconsulting.com/)

Now let’s shift perspective. Let’s assume, for a moment, that everyone is honest and altruistic. What if this data is used for good? Because in many cases—it is.

Below are several examples of browser data being used ethically and effectively to improve user experience, ensure compliance, and deliver relevance:

* * *

### 🌍 IP Address

Think of IP addresses like postal codes. In the U.S., it's ZIP codes. In the U.K., it's postcodes. In India, they're called PIN codes. These codes reveal geographic regions, and IP addresses do something similar. They're issued to ISPs and carriers in specific locations, which means they can be used to approximate a visitor’s region.

This can be useful to:

-   Tailor experiences by country or region
    
-   Ensure compliance with local privacy laws, such as **GDPR** (General Data Protection Regulation), which protects EU citizens’ data privacy and requires that companies treat personal data with transparency, security, and lawful processing
    
-   Enforce international legal restrictions—many businesses are required to block traffic from **sanctioned countries**, such as Iran and North Korea, under export control laws
    

Note: This information reflects where the traffic _originates_ on the internet. However, attackers or malicious users can obscure their location using **VPNs or proxies** to appear from different countries. We’ll explore this more in a future post.

Knowing your IP helps sites remain safe and compliant.

* * *

### 🌐 User Agent

Different browsers behave differently. Chrome, Firefox, Safari—all interpret HTML/CSS/JS in slightly different ways.

By reading the browser's User Agent string, developers can:

-   Serve compatible code
    
-   Adjust styles for specific quirks
    
-   Avoid rendering bugs
    

For example, Safari may block certain features like autoplay video or lack support for some JavaScript APIs available in Chrome or Firefox. A page component—like an interactive chart or modal window—might not load or behave as intended if not adjusted for the browser’s behavior.

Reading the User Agent allows developers to deliver a native, seamless experience regardless of browser choice.

* * *

### 🗣️ Language Detection

Your browser often sends a preferred language setting.

-   Sites can automatically render in English, Spanish, French, etc.
    
-   It reduces friction and boosts accessibility for non-English speakers
    

You shouldn’t have to click a flag or guess what to click on a homepage.

* * *

### 🕒 Time Zone

Knowing your time zone allows:

-   Contextual greetings ("Good morning")
    
-   Time-sensitive UI features (like calendars or reminders)
    
-   Better logging and tracking of user sessions
    

Even simple UX benefits like aligning timestamps to your local time are valuable.

* * *

### 📱 Touchscreen & Display Type

If the browser reports you’re on a touch-enabled screen, developers can:

-   Enlarge buttons and make UI elements more touch-friendly
    
-   Adapt visualizations and navigation to mobile-first design
    

Display size and resolution also help improve layout and readability.

* * *

### ✅ Real-World Example

When I first built this project, the default view was designed for laptops and desktops. It looked great on my Mac.

Then I opened it on my iPhone.

It sucked.

The text was small, buttons were awkward, and it required a lot of scrolling. So I used JavaScript to detect screen size, touch capability, and device type—and adjusted the layout dynamically.

(Mine is basic. But modern frameworks like React, Vue, and Next.js can do this incredibly well.)

* * *

### The Takeaway

Yes—browser data can be abused. But it can also be used ethically to:

-   Create better user experiences
    
-   Increase accessibility
    
-   Comply with international laws
    
-   Serve content relevant to your location, device, and preferences
    

Next time, in Part 3, we’ll explore where things start to get murky: 🧬 The Browser Fingerprint—how dozens of tiny signals can be stitched together to create a unique ID.

Stay tuned, **Jeff**
