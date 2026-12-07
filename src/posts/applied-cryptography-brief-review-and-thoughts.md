---
title: "Applied Cryptography - brief review and thoughts"
date: 2019-04-05
tags: [security]
summary: "A short review of Bruce Schneier's Applied Cryptography, and why it reads more like an accessible, witty guide than a textbook."
canonical_url: https://www.linkedin.com/pulse/applied-cryptography-brief-review-thoughts-jeff-cooper
source: linkedin
---
![Applied Cryptography - brief review and thoughts](/img/applied-cryptography-brief-review-and-thoughts/hero.jpg)

  

Today I finished reading Bruce Schneier’s Applied Cryptography. I’m feeling the same way mentally as I felt physically after completing a marathon. While the book is long and covers a lot, Schneier’s writing style is very accessible, witty, wry, and sometimes edgy (this was published in the mid 90s, not sure it would read quite the same if published in 2019). Point being, it is as good a read as such a book can be – it does not read like an academic paper or textbook. As an example, he provides a brief overview of quantum computing. I’ve listened to multiple podcasts on the topic; Schneier’s book was the most clear and concise explanation I’ve read at the cursory level.

While published in the mid 90s, most of it is still relevant today. While some protocols have come and gone, the principle behind them remain true today. So don’t think “this book is 25 years old, how can it be relevant” – it absolutely is.

A few key takeaways, some of which were directly from the text, and some from thinking about the material:

1.      The math behind modern cryptography can be referenced back to Euclidean math, which is some 2400 years ago.

  

2.      The math behind modern cryptography is not proven. The “P versus NP problem” is unsolved. A lot of smart people in the public and academic sectors all agree the math is hard. But without a mathematical proof, who knows if a nation-state (US, Israel, China, Russia, North Korea, etc.) has broken modern cryptography and simply not revealed it publicly.

  

3.      Modern cryptography used today such as public / private keys dates back to the 1970s with the only change is the size of the key (e.g. from 128 bits to up to 8192 and more for modern high-security keys).

  

4.      Kerchkhoff’s Principle – “A cryptosystem should be secure even if everything about the system, except the key, is public knowledge”.

  

5.      Don’t “roll your own crypto” – in fact, be highly suspicious to write your own or buy into proprietary cryptographic algorithms, protocols, etc. The best cryptography that has withstood the test of time is that which is publicly available, tested, and scrutinized.

  

6.      All that said, based on what we know, modern cryptography is good, so the attacks we see are not against the cryptography itself, but the peripherals. It is very difficult to break the cryptography, but much easier to get the key (the secret, the password) by phishing attacks. Or it is likely easier to bypass a poor implementation. Even as we see Blockchain systems, which are highly dependent on cryptography, the “hacks” against them are not in the underlying cryptography, but rather in poor implementation, poor software, or other non-crypto attacks (e.g. 51% attack against Ethereum classic earlier in 2019).

  

I highly recommend you check out Schneier’s site / blog [https://www.schneier.com/](https://www.schneier.com/) and Applied Cryptography [https://www.schneier.com/books/applied\_cryptography/](https://www.schneier.com/books/applied_cryptography/).

  

There you have it, my quick assessment of Schneier’s Applied Cryptography. I’m going to hit the shower and take an ice bath now!
