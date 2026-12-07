---
title: "Dev Testing: Perfect. Peer Review: Disaster."
date: 2026-04-20
tags: [ai]
summary: "Why AI skills that worked for their authors failed with a peer, and how nondeterministic agentic workflows need different handling than forms and picklists."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7451845510073851904
source: linkedin
---
Dev testing: perfect. Peer review: disaster. Same skills. Different human.  
My colleague and I built a set of AI skills to automate parts of our security review process. We tested them thoroughly. We knew exactly how to prompt them because we wrote them.  
Then a peer tried it cold. Wrong skill. Wrong flow. Wrong result.  
My first instinct was user error. My second instinct was better.  
If you’ve spent your career in traditional app dev, you know how to solve this. Forms. Picklists. Constrained inputs. It works because deterministic systems need deterministic inputs. But that’s the wrong answer here. Agentic workflows are nondeterministic by design. Constraining the input trades away the thing that makes them useful.  
So I changed my approach. I built what I’m calling a pre-flight check.  
Before the skill acts, it validates the input. If the prompt doesn’t match what the skill expects, or a prerequisite is missing, it stops and opens a dialog. It doesn’t guess. It doesn’t barrel forward on bad inputs and produce garbage.  
I thought about how I’d handle the same situation as a human. If a colleague handed me something incomplete, I wouldn’t just start working. I’d ask a few questions first. Make sure we were aligned. Then start.  
Claude Code does this natively in Plan Mode. I had to build it explicitly into my skills. Once I did, the same test cases that failed gracefully resolved into the right flow.  
If you’re handing agentic workflows to real users for the first time, how are you handling the gap between how you prompt and how everyone else does?  
Opinions are my own.
