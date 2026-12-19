---
title: "OpenCode and the agent harness continuum"
date: 2026-12-19
tags: [ai, architecture]
summary: "A first look at OpenCode against Pi, Codex CLI and Claude Code, comparing how bare-bones or polished each is, plus guardrails and model access."
---
This weekend I'm setting up and poking around OpenCode, an open source agent harness.

I've spent the past several months working with Pi, so I'm comparing as I go.

Picture a continuum. Pi sits at the far left, most bare bones. Vendor harnesses sit at the right, polished and turnkey: Codex CLI, which is open source, and Claude Code, which is proprietary. OpenCode lands in between. Still open source, which I love, but a little more finished than Pi.

![Agent harness continuum from bare bones to ready out of the box. Pi: bare bones, no guardrails, many providers. OpenCode: more polished, permission rules, many providers. Codex CLI: vendor-built, OS sandbox, OpenAI API. Claude Code: vendor-built, proprietary, OS sandbox, Anthropic API.](/img/opencode-and-the-agent-harness-continuum/harness-continuum.png)

What's the same: Pi and OpenCode both connect to many providers. OpenCode makes it very easy, with pre-built configs for things like AWS Bedrock using an SSO profile. You can use providers where you already have subscriptions or token purchases, and it also offers its own inference, some free and some on paid plans.

Codex speaks OpenAI's API natively and Claude Code speaks Anthropic's. You can route either through a gateway, but that's extra plumbing.

What's different: Pi ships bare bones by design. You build your config until it's tailored to you. I've had sessions where Pi didn't work consistently on longer turns, and there were token budget configs to sort out. That's part of what Pi is, so no complaints. But some days I spent more time tuning Pi than working on the thing I was trying to do. OpenCode looks more like a polished harness with common tools built in, plus config options that suit enterprise and team deployment.

Guardrails differ too. Pi ships with none, by design. OpenCode adds permission rules, which are policy, not isolation. Codex and Claude Code add OS-level sandboxes.

That's a preliminary read, not a verdict. I'll share feedback as I go.

Where do you sit on the continuum, and what pulled you there?
