---
title: "Open vs. closed AI: harness, model, and tools"
date: 2026-12-02
tags: [ai]
summary: "Why \"open versus closed\" AI covers three parts, the harness, model and tools, not just the model."
canonical_url: https://www.linkedin.com/feed/update/urn:li:activity:7533929987075141633/
source: linkedin
---
When people say "open" vs "closed" AI, they usually mean the model. That's only a third of the story.

Three pieces:

- **Harness:** the interface you work in. Claude desktop app, Claude Code, ChatGPT, Codex, Pi, Hermes.
- **Model:** the LLM doing the thinking.
- **Tools:** what the whole thing can actually do. Web search, file access, calling a SaaS service.

Claude and ChatGPT (and Claude Code and Codex) are curated, "closed" packages. One company owns the harness, the model, and how the tools work. Think iPhone. Unless you jailbreak it, you live in a fixed ecosystem and extend it through the app store. Not a perfect analogy, but a useful one.

(Yes, you can point Claude Code and Codex at other models. It works, but it's not the path they're built around, and you give up some polish.)

"Open" is closer to Linux. Pick a harness like Pi or Hermes, point it at whatever inference endpoint you want, and add your own tools. It's open source and extensible. The tradeoff: what Claude Code or Codex tunes for you out of the box, an open harness may need you to tune yourself. Sometimes a lot.

Quick definition: an inference endpoint is the API in front of a model. The harness never talks to the model directly. It sends a formatted request to the endpoint and reads the response. That endpoint can be a vendor's, a cloud provider's, or a model you host yourself. They don't all speak the same format, so open harnesses sometimes need a translation layer.

Models are their own open vs closed question. Open harnesses can still call Anthropic or OpenAI. They can also run local or open models like DeepSeek, Kimi, Nemotron, Ergo, or Qwen, and some of those deliver near-frontier results at a fraction of the cost.

Then there's the middle: Cursor (now Grok Build). The harness is closed and company-maintained, but it supports many models, including third-party ones.

The ecosystem is moving fast. If you're just starting with agentic coding, I'd still start with Cursor (now Grok Build). Begin with the desktop app, move to the CLI, then branch out to Claude Code, Codex, or an open harness like Pi. It makes a good bridge to whatever comes next.

Which are you running today: closed, open, or a mix? What made you pick it?

\#AgenticAI \#AI \#DeveloperTools \#OpenSource
