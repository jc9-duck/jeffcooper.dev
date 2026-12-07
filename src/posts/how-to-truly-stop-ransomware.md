---
title: "How to Truly Stop Ransomware"
date: 2024-06-26
tags: [security]
summary: "Why ransomware works against centralized data under one key, and how decentralized storage and encryption with biometric keys could stop it."
canonical_url: https://www.linkedin.com/pulse/how-truly-stop-ransomware-jeff-cooper-4mksc
source: linkedin
---
![Image created with Generative AI](/img/how-to-truly-stop-ransomware/hero.jpg)

News headlines frequently report the latest company (this week, it happens to be healthcare and car dealerships) being offline due to ransomware. I am beyond frustrated because the means to stop this exist - we need organizations to take action.

### What is Ransomware?

Ransomware attacks exploit the fact that organizations often store data in centralized locations, usually encrypted with a single encryption key. For example, a healthcare organization might capture all patient records in a single database, likely encrypted with a single key. When this database is compromised, all patient data is at risk. The attacker may encrypt the data in place and demand a ransom for the decryption key or may threaten to release the data unless paid. The core issue is the massive amounts of data being centrally stored and often weakly protected.

### How to Stop Ransomware?

If the problem lies in central storage, the solution is data decentralization. Blockchain technology has shown how decentralization can work in currency and smart contracts, and some organizations have started exploring “decentralized identity.” Instead of a central organization holding all the data, individuals hold their data, and the system accesses it only when required. For example, in Bitcoin, there is no centralized bank; attackers cannot target a central location to steal Bitcoin but can only attempt to attack individuals. Economically, this approach becomes infeasible for widespread attacks.

### How Would This Work in Healthcare?

In healthcare, rather than storing all patient data in a centralized database, each patient could hold their own data in a digital wallet (e.g., an app or personal cloud store). When healthcare providers need access, they request permission, which the patient grants for a limited time (e.g., during a doctor visit), after which access is revoked. This model makes it economically impractical for attackers to target individual patients, as they lack the resources that larger organizations possess and are less likely to pay ransoms.

### A Bridging Solution

Implementing full decentralization is challenging and requires significant retooling and time. As an interim solution, organizations could adopt a "bring your own key" (BYOK) model. In this scenario, the organization stores the data, but each customer holds their encryption key. This is akin to a bank lockbox: the bank secures the box, but only the customer holds the key. For healthcare, this means the system would request access to the patient's key during visits, decrypt and use the data, and then erase the key from memory once the visit concludes.

### Key Loss Concerns

A major concern with these solutions is key loss. If users lose their key, accessing their data becomes impossible. However, using biometric-based keys, like FaceID, mitigates this risk. In developed nations, over 80% of the population has a smartphone, making biometric solutions practical and harder to lose than traditional keys.

### The Call to Action

The technology to stop ransomware is in place; we need companies to take action now.
