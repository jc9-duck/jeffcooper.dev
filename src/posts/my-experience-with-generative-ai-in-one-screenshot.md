---
title: "My Experience with Generative AI, in One Screenshot"
date: 2025-07-26
tags: [ai, architecture]
summary: "Why generative AI tools confidently say a change will work when it won't, and why to dry-run and simulate changes before deploying."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7354871421350670336
source: linkedin
---
This screenshot sums up my experience with #generativeAI tools better than any whitepaper ever could.

All the config tasks completed successfully. Great!  
Except… the service doesn't start.  
Which means… none of it matters.  
(And yet the tool confidently says: "Everything should work properly.")

I’ve had solid success using GenAI for small, self-contained tasks. But every time I throw it into a complex, real-world, multi-variable situation?  
It confidently nudges me with:  
“Looks good—go ahead and deploy it!”  
Spoiler alert: If you do, there’s a good chance you’ll trigger a Resume Generating Event (RGE).  
(Resume Generating Event.)

This is also why I’m not ready to run a GenAI agent in my environment.  
If an agent had reviewed this situation and “thought” everything looked good, it might’ve gone ahead and made a change… that clearly wouldn’t work.  
Unless you have a very closed-loop, low-complexity environment, turning a general-purpose LLM agent loose on production infrastructure feels… risky at best.

To clarify: I'm referring to general-purpose agents like OpenAI #ChatGPT, xAI #Grok, or GitHub / Microsoft #Copilot —not purpose-built agents designed for specific, narrowly scoped tasks.

I’ve said it before, and I’ll say it again:  
If you don’t understand your environment, your architecture, your code, or your ecosystem…then the GenAI tool won’t either.  
And it will make suggestions that seem reasonable—but ignore critical nuances.

YOU are the one deploying code.  
YOU are the one on call at 2 a.m.  
So YOU need to make sure YOU know what YOU are doing.

Pro tip: Use "dry run" or preview features wherever you can. These help simulate changes before they go live. Most good tools offer something like this—use it. Examples include aws cli --dry-run, ansible --check, terraform plan, and gcloud preview.

Let GenAI assist you, but don’t let it drive… unless you like surprises.
