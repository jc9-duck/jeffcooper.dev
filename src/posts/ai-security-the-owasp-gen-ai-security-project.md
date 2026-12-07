---
title: "AI Security: The OWASP Gen AI Security Project"
date: 2025-12-15
tags: [ai, security]
summary: "Which security fundamentals carry over to generative AI, such as untrusted input and least privilege, and which need new guardrails."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7406370109205733376
source: linkedin
---
This weekend I went deep on AI security: revisiting the OWASP Gen AI Security Project (including Top 10 for LLM apps) and thinking through Model Context Protocol #MCP security patterns.  
A lot of the fundamentals carry over, and that’s the good news:  
Untrusted input can still hijack behavior. Prompt injection is not SQL injection mechanically, but it’s the same class of problem: letting attacker-controlled content steer the system.  
Least privilege still wins. If a user can only access record A, they should not be able to infer record B through retrieval, tools, or clever prompting.  
Authorization has to exist at the retrieval and tool layers, not just in the app UI. “The model said so” is not an access control model.  
Strict output handling matters. If an LLM output feeds another system, treat it like untrusted data: constrain formats, validate, and gate execution.  
But the part that feels genuinely new is this:  
We’re dealing with probabilistic, language-driven systems where the attack surface includes semantics, persuasion, and social engineering against a machine that can take actions.  
And once you add tools, plugins, or MCP servers, the biggest risk is no longer “the chatbot says something wrong.”  
It’s excessive agency: the model doing the wrong thing on your behalf, at machine speed.  
One more twist of irony:  
A lot of “LLM firewall” and “guardrail” approaches are themselves model-assisted.  
Useful, yes. But it means the control layer can inherit some of the same failure modes. These should be treated as layered mitigations, not a magical gate.  
My takeaway:  
Apply the classic patterns aggressively (least privilege, explicit authorization, segmentation, logging, strict output validation), and use AI-native guardrails as safety layers while the space matures.  
Guardrails now. Better controls soon. Fewer surprises either way.  
What are you prioritizing first in your GenAI security approach: porting proven controls, or building AI-native guardrails?

(image source - OWASP - link in comments)
