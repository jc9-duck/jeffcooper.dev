---
title: "Field Notes on the Agentic Stack"
date: 2026-08-19
tags: [ai, architecture]
featured: 7
summary: "A 14-part build log on coding agents, model routing, MCP and gateways, written from hands-on work."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7495854821221072896
source: linkedin
---
## Post 1: Intro

*Originally posted 2026-08-19 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7495854821221072896)*

I've been busier than I've been in years, and building more than I have in years. Those two aren't supposed to go together, but here we are, and I'm having a blast.

My day job has had me deep in agent tooling. I've also been diving into it on my own time, mostly because I can't help myself. Somewhere in there I realized I had enough scattered notes and half-finished experiments to actually be useful to other people, if I bothered to write them down.

So I'm starting a series: Field Notes on the Agentic Stack. No promises on frequency. Some weeks I'll post twice, some weeks not at all. What I will keep consistent is the thread: practical, tangible stuff for people actually building with agents, not theory.

Here's roughly what's coming. Pi as an agent harness. Model agnostic systems instead of marrying one vendor. Picking the right model for the task. Running agents across multiple terminals, including how one orchestrator session can actually manage several others instead of you switching between five tabs yourself. And eventually MCP, not the servers everyone's already covered, but the gateway layer: observability, policy enforcement, keeping this from turning into shadow IT with extra steps.

First up, a peek at Pi. Say you want an agentic coding tool that can talk to any model backend: Anthropic, OpenAI, Nemotron, GLM, hosted locally or through a provider like NVIDIA's inference hub or AWS Bedrock. You can bend Claude Code or Codex toward other models, but it's not native, and in my experience it's clunky. Cursor gets you closer, but it's still Cursor's world. Pi is different, purpose-built for real model agnosticism, not a workaround. The tradeoff: using Pi is less like buying a Millennium Falcon toy and more like buying the thousand piece Lego version. Slower to build, less polished out of the box, but you built it, and you can swap pieces whenever you want.

I'll be sharing code where I can. Everything here is open source, including some tooling from NVIDIA I've been working with. To be clear, this isn't an NVIDIA blog and I don't speak for them. This is just what I'm learning as one practitioner poking around in public.

What's the one tool outside your usual stack you've been meaning to try?

## Post 2: A quick history of coding agents

*Originally posted 2026-08-19 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7495985559455150081)*

While other editors had some head start, for me, ChatGPT started the coding agent era.

Copilot went generally available in June 2022, quietly, inside the VS Code IDE, autocomplete on steroids. AWS previewed CodeWhisperer that same month. Neither made me sit up. Then ChatGPT launched that November, and that's the moment it landed for me. Type a prompt, get code back. Mind blowing at the time, painful in hindsight: tiny context window, shaky code quality, generation that died mid output, constant copy-paste between a chat window and VS Code.

I stitched that chat experience into the IDE with one of the early, unofficial ChatGPT extensions built on the OpenAI API. Kludgey is generous, but it worked.

Copilot kept maturing into something more native. Still traditional coding though, I'm opening files, editing, reviewing. More like pair programming with a fast, occasionally wrong partner.

Cursor, launched in 2023, perfected that model for me. It forked VS Code but built AI in from the ground up instead of bolting it on. To me, that was the pinnacle of the IDE centered approach.

Then Anthropic shipped Claude Code in February 2025, and it broke the model entirely. You're not looking at files anymore. You're structuring prompts, writing skills, feeding requirements and test criteria, and letting the agent go do the work. The first time I opened it, before real time in Cursor, it felt daunting. After Cursor, coming back to Claude Code, it clicked.

Others followed. OpenAI shipped Codex CLI in April 2025. Cursor launched its own CLI agent in August 2025. None are technically locked to one model family, you can point most elsewhere. In my experience, that's true on paper more than practice. Claude Code feels tuned for Anthropic's models, Codex for OpenAI's. Cursor is the exception, real multi-model support for a while now, including a jointly trained Grok model via its xAI partnership.

That's what pushed me toward Pi, a genuinely open source, model agnostic tool. Not the only one out there, but the one I've spent the most time in. Load models from multiple providers, mix and match, and there are early tools for automatically routing a task to whichever model handles it best. More on that later.

Same tradeoff I opened this series with. Claude Code is the Millennium Falcon toy, polished, ready to fly. Pi is the thousand piece Lego version, you assemble it yourself, and it's not as slick out of the box.

What you get in exchange is real choice. Nothing in Pi is hard coded to one model, so you pull in whatever works best for you. Community packages exist, and you can build your own. Since Pi talks to AI, you can use AI to build the package you need.

Where did your path actually start? Copilot, ChatGPT, Cursor, something else?

## Post 3: Setting up Pi

*Originally posted 2026-08-21 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7496577226767757312)*

Sign into Claude Code and you get models and tools ready to go. Sign into Pi for the first time and you get almost nothing. That's not a bug, it's the whole design.

Pi ships with a small, fixed set of built-in tools, read, write, edit, bash, plus a few for search, instead of the long list of slash commands you'd get elsewhere. First launch feels anticlimactic. Remember, we didn't buy the Millennium Falcon toy. We bought the thousand piece Lego kit, and now we're building it.

Before you install anything, a word of caution. Many coding agents put some kind of guardrail between themselves and your machine, permission prompts, workspace sandboxing, native OS controls, the specifics vary by tool. Pi doesn't. By its own docs, it runs with the full permissions of whatever launched it. That's not an oversight, it's by design.

My recommendation: don't run it bare. Use a container. Pi's own docs point to a few options here, including Gondolin and OpenShell, NVIDIA's policy-controlled sandbox, worth its own post later in this series. For now, we're standing up a simple Docker container, since MCP servers and an agent gateway are both coming later and I want one consistent foundation to build on as this series goes.

Next you'll need an API key, and you're not limited to just one. NVIDIA offers a free tier to get started, link in the comments. Anthropic, OpenAI, AWS Bedrock, a local model, any inference endpoint works, wire up two or three if you want. This is the model agnostic part in practice: Pi isn't married to one provider, and later in this series we'll get into dynamically routing between models based on the task.

Once you're connected, you're in business. But you'll quickly want more: subagents, web access, an MCP adapter. You can install these directly in Pi: pi install npm:pi-mcp-adapter, pi install npm:pi-web-access, pi install npm:pi-subagents. If you're running in Docker, install them and also bake them into your Dockerfile, or your next container launch starts back at zero.

Some extensions you'll actually need, like the three above. Others are just fun. Look up pi-powerline-footer if you want a persistent status line, model, git branch, context usage, cost, all visible at a glance, similar in spirit to Claude Code's status line. Not required, but kinda neat.

If you've made it this far, congrats, you have a minimum viable Pi setup, actually functioning. Try prompting it: search the web and summarize the latest headlines, or write a simple Python script to do X, or even review my Pi config and suggest how to configure it further. Odds are it gives you a solid suggestion, and if you like it, it'll implement it too.

One more reminder: if you like what you've built, save it to your Dockerfile so it's there the next time you launch.

I encourage you to actually do this. Total cost: zero dollars. What's stopping you?

## Post 4: Bringing your own model

*Originally posted 2026-08-24 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7497668669179781122)*

My last post showed native Pi providers, Amazon Bedrock and NVIDIA's inference hub. Today: a provider Pi has never heard of. My own laptop.

For this demo I'm using Ollama, running llama3.2:1b, on a Mac, in Docker. Nothing heavy needed, I'm on an older M2 with an external SSD, and this is plenty for a demo. If you don't have Ollama yet, details in the comments.

One catch worth flagging: Ollama runs natively on my Mac, not inside Docker. Docker Desktop on Apple Silicon can't pass GPU acceleration into a container, so a containerized model server would be CPU only. Only Pi lives in the container. Ollama stays on the host to keep its speed.

Once installed, confirm it's working: curl <http://localhost:11434/api/generate> -d '{"model": "llama3.2:1b", "prompt": "say hi", "stream": false}'  
Now tell Pi about it. Since Pi runs in Docker, we persist this the way we've persisted everything else, bake it into the image.

First, a small extension file using Pi's pi.registerProvider() API: an endpoint URL, Ollama exposes an OpenAI-compatible API at /v1, a request format, and available models. Instead of hardcoding a model name, the file fetches Ollama's model list live on every startup, so whatever you've pulled locally just shows up.  
Then we update settings.json to load that extension automatically, one line telling Pi to run this file on startup. The settings file itself is always named settings.json, Pi looks for it by that name. What you name the extension file it points to is entirely up to you.

Pi has zero built-in awareness of Ollama, this is the one place we explicitly tell it where to look. One networking detail: since Pi runs in a container but Ollama runs on the Mac itself, the extension points at host.docker.internal instead of localhost, Docker Desktop's DNS name for reaching the host from inside a container.

Rebuild the container, launch Pi, and select the model, same --provider and --model flags as Bedrock or NVIDIA.

Mac, Docker, and Ollama are just my setup for this demo. The concept generalizes: any self-hosted inference endpoint, a Linux box on your network, a model server at the office, works the same way. Give Pi a URL and a model list, and it doesn't care where that endpoint actually lives.  
Bedrock, NVIDIA, and a laptop sitting next to me are, architecturally, the exact same thing to Pi.

I'd genuinely encourage you to follow along on this one. I broke down every piece, the model, the container caveat, the extension, the networking, specifically so you're not left stitching together five different docs pages the way I was. That's the whole point of doing this in public. My GitHub site with this setup is in the comments below.

If you build it, tell me what you pointed it at. What's on your network that you'd want an agent to reach, if it were this easy?

## Post 5: Why model routing

*Originally posted 2026-08-24 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7497798747138228224)*

Not every problem needs your best model. Not every day does your best model even work. That's the whole case for routing.

This post is the why. Next one is the how, actually wiring a router into Pi. But the why matters first, because "just call the frontier model every time" is the default, and defaults deserve scrutiny.

Start with task fit. Models aren't interchangeable. One is sharper at programming, another handles long agentic workflow logic better, another is fast and cheap and plenty accurate for simple lookups, and a few are multimodal, audio, image, video. A router lets you match the model to the actual job instead of running everything through one generalist because that's what you signed into.

Then confidence and accuracy. Some tasks warrant routing based on how confident a model is in its own output, or how accurate a given model tends to be for that category of task. Not every call needs the same bar.

Then cost. Not every prompt needs the frontier model. A router lets cheap tasks stay cheap and saves the expensive model for what actually needs it.

Then availability, and this is the one with real teeth. Frontier providers go down. Per third-party monitoring, Anthropic and OpenAI have logged roughly 400 and 375 recorded incidents respectively since January 2025, ranging from brief model-specific degradation to multi-hour outages, including an authentication outage on Claude this past August. Add token limits and throttling on top of that. If your agent only knows one provider, their bad day is your bad day. A multi-provider, multi-model routing strategy isn't just optimization. It's resilience.

Put those four together, task fit, confidence, cost, availability, and single-model, single-provider setups start looking less like simplicity and more like a single point of failure you chose on purpose.

Next post: how this actually gets built into Pi.

Which of these four reasons is the one you've actually run into yourself?

## Post 6: Wiring in the router

*Originally posted 2026-08-27 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7498757582946422784)*

NeMo Switchyard is wired into Pi now as our model router. There are options out there for this, I'm using NVIDIA's open source one. Switchyard is a proxy that sits between Pi and whichever model actually handles the request.

Here's the flow: Pi sends requests to a small local router on port 4100, which tries Switchyard, listening on port 4000, first. Switchyard calls a local Ollama model as a classifier, that judgment decides whether the request stays local on Ollama or escalates to NVIDIA. Then Switchyard proxies the request on Pi's behalf. Every single prompt gets its own classify-then-route decision.

It's all one config file, routes.toml, three layers.

- Clients: how to reach a provider, its own auth.
- Targets: one model paired with one client.
- Routes: what Pi actually asks for by name, a weak target for simple stuff, a strong one to escalate to, a confidence threshold deciding which wins.

Small file, real work, we'll open it properly next post.

One thing worth calling out: Switchyard has no concept of "availability." The classifier picks a target by task complexity, decided before the call, not availability. So we added a thin proxy of our own: if the classifier's pick fails or gets rate limited, it falls through a chain, a bigger local Ollama model first, Qwen 2.5 14B, still free, just slower, then paid options on AWS Bedrock.

That Bedrock leg took real digging. Amazon's own Nova models were a dead end, only reachable through Bedrock's native API. Claude needed a different wire format, and our account lacks access yet. What worked cleanly: two open weight models Bedrock happens to host, OpenAI's GPT-OSS 20B and Zhipu's GLM-5. Cheap, no approval gate. We forced a fake failure through the whole chain to prove the fallback cascades, not just that each piece works alone.  
Here's the tell it's actually working: I run pi-powerline-footer, the status line extension from a couple posts back. Once Switchyard's wired in, the model name there stops showing the native model and just reads switchyard. Makes sense, it's a proxy. As far as Pi's concerned, it's talking to Switchyard and nothing else.

Pull this down from my GitHub, link in the comments, model-router folder. I included a log visualization container on port 4321, turns Switchyard's structured logs into a sequence diagram you can click through request by request.

Four files worth knowing:  
1. routes.toml, the config above  
2. failover-proxy.mjs, the fallback behavior Switchyard is missing  
3. trace-server.mjs, the viewer  
4. entrypoint.sh, starts all three on boot

Stuck? Just ask Pi to help you configure Pi.

Remember, we didn't buy the toy Millennium Falcon. We bought the 7,541 piece Lego kit, some assembly required (thanks Edward Wustenhoff for the LEGO fact check 😉 )

What would you want your own fallback chain to hit first, free and local, or the sure thing?

## Post 7: Routing by task, not just difficulty

*Originally posted 2026-08-31 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7500204351488135168)*

A simple question deserves a simple model. A coding question deserves a model that's actually good at code. A deep reasoning question deserves something built for that. Difficulty was never the only variable that mattered, task type is too, and until this round, our router only understood one of them.

Last post, Switchyard had a real availability chain behind it. If the primary pick was down or rate-limited, it fell through to a backup, then another. Good, but it was still only ever answering one question: is this task too hard for the cheap model? Escalate or don't. It never asked what kind of task this actually was. That's the gap we closed.

To get there, we modified routes.toml, adding a second routing rule alongside the original one. Switchyard's classifier supports a "custom" mode that drops the old weak or strong only limit. You list as many target models as you want, write your own judge prompt describing the categories you care about, and force that judge to answer in a specific structured format. A small policy rule then reads that structured answer and dials whichever model got picked. The judge itself is cheap and local, it never answers the user, it just decides who does.

We tested it by throwing three deliberately different prompts at the same route: say hello in exactly 3 words, a request to reverse a linked list and explain the pointer logic, and a request to prove there are infinitely many primes. Same endpoint, same route, every time. The model field in each response came back different: a small local model for the greeting, a coding-specialized model for the linked list, a reasoning-specialized model for the proof.

Then we pulled up the log viewer from last post, and it made the whole thing obvious at a glance. A plain table, model name right there next to each request, no digging through raw logs to figure out who served what.

The config now living in GitHub does this out of the box. Clone it, drop in an API key or two, and it's already routing by task type, not just by difficulty. For this demo specifically: a small local Ollama model for the easy stuff, Mistral's Devstral for coding, and an NVIDIA reasoning-tuned model for the hard stuff. None of that is special, swap in whatever specialists you want, that's the whole point.

As always, the CTA is the same: go try it. At minimum, a free NVIDIA API key gets you in the door.

Where's the first place you'd want a specialist model handling your traffic instead of one generalist?

## Post 8: "Just add a vision model"

*Originally posted 2026-09-02 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7500936453103955968)*

If you have been following this series, we have the router doing task-type-aware routing. A cheap local model for quick stuff. A coding-specialized model for code. A reasoning model for deep-thinking prompts. Config-driven, tested, working.

Then came an obvious-sounding gap: none of it understands images. That matters a lot in practice. Screenshot an error, paste a stack trace, hand the agent a UI bug instead of describing it in words. "Just add a vision model" turned out to be four separate problems stacked on top of each other.

1: it wasn't a routing problem. Wired in a real vision model, wrote the route, tested it directly. Worked fine. Tried it from inside the actual coding agent. Nothing. The agent's own model-registration code had "text only" hardcoded for every model it knew about, independent of routing config. The fix wasn't in the router at all.

2: a real upstream bug. Fixed that, tried again. New error, straight from the provider's backend, it was miscounting image tokens received versus images sent. Isolated it fast. A plain minimal request worked. A request from inside the agent, carrying its full toolset definition, didn't. The agent's own tool-schema prompt was confusing the vision model's counting logic. Not our bug, but ours to work around.

3: making the workaround invisible. The blunt fix, turn tools off, works from the CLI. But nobody wants to remember a flag every time they switch models mid-conversation. So a small extension watches for "you just switched models," drops tools automatically on the vision model, restores them the moment you switch away. Verified it fires correctly, doesn't leak into the next request.

4: still open, told straight. Pasting a screenshot from the Mac clipboard into a containerized version of the tool hits a wall. The clipboard temp file lives on the host, the container can't see it. The obvious Docker fix didn't fully hold up on inspection either. Real, unresolved, noted honestly rather than smoothed over. For now: drop the screenshot into the shared project folder instead of relying on paste.

None of this shows up on a model's landing page. It shows up when you wire it in. The config for all four fixes lives in the same repo everyone else pulls from, so the next person doesn't repeat it.

Model for the curious: NVIDIA's hosted Llama 3.2 Vision this round. Could be swapped for whatever you've got access to.

I'll keep digging on layer 4. The end goal isn't "here's a separate model you have to remember to switch to." It's whatever you drop into the prompt, text, image, file, screenshot, just gets handled. That seam shouldn't be visible to the person typing.

You can build this yourself. Grab an NVIDIA API key and go. Anyone already solved the container-clipboard problem, in this stack or a different router entirely? I'd genuinely like to know what you landed on.

## The real-world reason for model availability

*Originally posted 2026-09-04 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7501663109950996480)*

Three status pages turned red on the morning of September 3, ChatGPT, Claude, and Grok. Mine stayed green.

Not because I got lucky. Not an I told you so either. In Post 6 of this series we wired a fallback chain into Switchyard, then forced a failure through it just to prove the failover wasn't theoretical, wasn't a cute party trick. This morning confirmed it without us forcing anything.

If you were running one provider that morning, your AI-backed work stopped the moment their status page turned red. If you were running Switchyard with multiple providers behind it, local, an internal inference hub, a cloud vendor, maybe even one of the exact providers that went down, it had somewhere else to go.

There's a cost here I don't want to gloss over. Going multi-provider means your setup has to be more agnostic, and that's not free. In practice it meant some adjustment on my end, a Claude skill tweaked here, a Cursor skill tweaked there. None of it was a major overhaul, the tools largely handle this for you. It still needs your own eyes on it, real QA, before you trust it when it counts.

None of this is a knock on any provider. They all came back. Outages happen to everyone eventually, that's kind of the whole premise of this series. The point was never which provider fails. It's what you built before it did.

If your primary AI provider went down this morning, what actually happens to your work?

## Post 9: A quick primer on MCP (before we talk Gateway)

*Originally posted 2026-09-08 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7503107453228670976)*

Where we've been: Pi installed, multiple model providers wired in, Switchyard routing across them, a light proxy handling failover. Today, MCP.

There's already a lot written on MCP itself, so I won't re-explain the whole thing. Just enough to set up the next post, which is the part I've found little written on: MCP Gateway, managing MCP at enterprise scale.

Before Anthropic introduced MCP on Nov 25, 2024, wiring an agent to your tools and data meant custom work per integration. Each service got its own config, its own auth, its own schema to read and understand before your first real call. If you've built against a handful of APIs, you know how much setup that is before anything useful happens.

MCP standardizes that layer. The LLM already knows how to reason about structured tool calls, so once a server is wired in, you can just ask in plain English, check this source, pull a record, update it, write it back, and the agent handles the mechanics. An MCP server exposes a set of tools, create, read, update, delete, that tell the model what it's actually allowed to do.

There's real debate on whether you need MCP at all. 🦄 Peter Steinberger, creator of OpenClaw, made this case on the Lex Fridman podcast: agents are already very good at calling CLIs directly, sometimes more reliably than through an MCP server. From a pure capability standpoint, he's not wrong. A model can learn any CLI or API if you point it at the docs.

From an enterprise security seat, my answer is emphatically yes, you still want MCP, and the reason is exactly what a bare CLI can't give you: a boundary. Point an agent straight at a CLI and it inherits whatever that CLI can do. Put an MCP server in front of it and you decide what's exposed in the first place, read only, no write, no delete, whatever the job actually requires.

That's the seam the next post lives in. Think of MCP Gateway as a policy enforcement point, the zero trust kind. Same idea as least privilege access for a person, applied to what your agent is allowed to touch. Logging, prompt logging, guardrails, all sitting at that boundary instead of trusted to the model's good judgment.

Swipe through the carousel for a diagram showing that mindset already at work inside the protocol itself, a human-in-the-loop review sitting between the agent and the model before either request or response gets trusted.

One tool worth knowing before Gateway: MCP Inspector, the protocol's own developer tool. Point it at any server, one command, and you get a UI showing exactly what that server exposes, its tools, resources, and prompts, plus how it's configured. (more on this in future posts)

MCP spec link below. Next post, we build the gateway.

Where do you land on the CLI versus MCP debate, capability or containment?

## Post 10: Wiring in MCP for real

*Originally posted 2026-09-16 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7505781473065717761)*

Today we're wiring in MCP servers to our environment.

We now have three servers: GitHub's public hosted one, and two of our own, local and private. Math-server, pure arithmetic, and docs-server, read, write, delete over a folder of real files, an API notes doc, a changelog, on-call contacts, an incident runbook. Nothing exotic, both are just small Python apps, each exposing a single HTTP endpoint at /mcp. Both live in the same repo and Docker setup as the rest of this series.

Pi reaches both by container DNS, math-server:3001, docs-server:3002. Each is also published to localhost, purely so I can poke at them from the Mac host, Pi never uses that address.

The wiring itself is almost anticlimactic. Pi's .mcp.json holds one entry per server under mcpServers, a name and how to reach it, http and a URL for mine, http plus a bearer token header for GitHub's. Same handful of lines, same shape. Pi doesn't know or care that one of these was built by a billion dollar company and the other was built by me on a Tuesday.

Adding MCP, without any guardrails in place, is incredibly easy, just add a config line to this file. At three servers on my machine that's fine, I can eyeball the whole file. At enterprise scale, dozens of teams, dozens of servers, nobody eyeballing anything, that same simplicity is how you get tool sprawl nobody reviewed. Worth keeping in mind for where this series is headed.

What actually matters is the manifest. Call tools/list against a server and it hands back exactly what it exposes: tool names, descriptions, the JSON schema for every argument. That's the real contract, not the README, not what you assume it does, what tools/list says it does. I pulled both manifests live with MCP Inspector, the official tool for this, bundled in the same Docker build, no separate install. Math-server: four tools, add, subtract, multiply, divide. Docs-server: three, read, write, delete, each with its own typed arguments.

I also wired up logging, every call hits a jsonl file, plus a small UI on port 5322 that reads it live. Nothing fancy, turns "did that actually work" into a glance instead of a grep.

Here's the part I'm setting up on purpose. Right now, every one of docs-server's three tools is fully reachable, nothing stops an agent from calling delete on any file in that folder. That's deliberate, this is the before picture. The next post puts agentgateway in front of this same server, and the gateway, not the server, decides only read gets through. The backend still genuinely implements write and delete, calling it directly still works. What changes is what's exposed, the whole argument for a gateway, now with an actual manifest to point back to.  
If you've wired up an MCP server yourself, was the manifest what you expected going in, or did tools/list surprise you?

## Post 11: Wiring in agentgateway, the part that didn't demo well

*Originally posted 2026-09-29 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7510498381421518848)*

The demo worked. Multiple MCP servers behind agentgateway, one endpoint, visibility trimmed per backend.

Then I actually used it. Real prompts over a live pi session. Simple math took over a hundred seconds once. A GitHub lookup fell through to web search instead of the tool sitting right there. A different phrasing got no tool call at all. Took longer than I wanted, chasing down four root causes before trusting the setup again. All the fixes are merged and live on GitHub, so let me walk you through them.

First: Ollama, local, was silently capping every request at 2048 tokens, no matter the model's actual context window. Proved it by burying a canary string, "SECRET CODE IS 4417," at the top of an 8,000-token prompt, model had no idea it existed. Fix was one env var, OLLAMA\_CONTEXT\_LENGTH=16384. Getting it to stick was its own fight, Homebrew regenerates the launch config on every restart and silently drops hand-edited env vars. Lost the fix twice before finding the file it respects. Once it stuck, a nine-prompt eval went from 0 correct to 8 out of 9.

Second: the model doing routing classification, llama3.1:8b, local through Ollama, wasn't reliable at its one job. Across calls captured, it echoed the JSON schema back instead of an answer four times, returned an empty object twice, got the data types wrong beyond that, only 5 of 14 came back valid. Ideally that classifier stays local, but on my setup it wasn't holding up, so the deliberate call was to move it to Bedrock, Qwen3-Coder-Next, zero parse errors across ten requests. Tried a cheaper Bedrock option first, gpt-oss-20b, worse than the original, 29 errors on 10 requests. Cheaper wasn't the answer.

Third: my default "strong" cloud model was Nemotron on NVIDIA's free community tier, and it simply did not perform under load on a free tier, exactly what you'd expect. For a default that has to hold up under real use, I moved to a paid tier with an SLA, GLM-5 on Bedrock, 9 out of 9 at around 9 seconds a call. NVIDIA is still there, selectable on demand, just not carrying default duty on a free tier.

Fourth, found while chasing the third: my failover proxy forwarded a specific error straight through instead of catching it, a normal 200 that puts the real error in the first streamed chunk, after headers are sent, so the old code passed it along instead of retrying. Fixed the detection, and found canceling an abandoned connection wasn't closing the socket, only aborting it was. Likely part of why that counter looked erratic.

Same class of prompt, math, docs, GitHub, went from one case at 101 seconds to a steady 9 to 48. Not blazing, but honest, every request in the last run landed clean, first try.

Next post, we'll get into agentgateway in more detail.

If something of yours worked in the demo then fell apart under real use, what broke?

## Post 13: One MCP config, and a say in what it exposes

*Originally posted 2026-10-03 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7512167403493949440)*

Back in Post 10 I wired MCP servers straight into Pi, one entry per server in .mcp.json: GitHub's hosted server and two I built myself. This is the after picture, with agentgateway sitting in front.

First change is the client config. Instead of adding every MCP server at the client, the client gets one entry pointing at the gateway:

"gateway": { "type": "http", "url": "<http://agentgateway:4000/mcp>" }

Behind that one URL are four servers: math, docs, GitHub's hosted server, and AWS's knowledge server. Adding another is a change in the gateway, not a new entry on every client. The GitHub credential lives in the gateway too, so the client config never carries it.

The slides show the gateway console with all four, each with its endpoint and a ready state. I'm using the UI because it's the easiest way to see what's connected. It isn't how you'd run this. Everything in the console is also configurable in code, and that's how you operationalize it. My gateway reads a config.yaml that lives in version control like anything else, mounted into the container read-only.

The bigger benefit is control over what gets exposed. For MCP servers you write, you decide which tools exist. For servers you don't, like a SaaS vendor's, you get whatever the vendor ships. GitHub's hosted server exposes 46 tools, including delete\_file, merge\_pull\_request and push\_files. You may not want every client to have those. You can filter on each client, but then every client has to get it right. A gateway does it once, in one place.

My docs server is the example. On its own it exposes the three tools it implements: read, write, and delete. Through the gateway it shows up as one, docs\_read. The gateway merges all four backends into a single list, and the docs\_ prefix is just the gateway labeling each tool with the server it came from.

Nothing changed on the docs server. It still implements write and delete, and calling it directly still reaches them. The gateway just doesn't pass them along, and the reason is one line of policy:

allow: 'mcp.tool.target == "docs" && mcp.tool.name == "read"'

It isn't only hidden from the list. Ask the gateway for docs\_delete by name and you get back "Unknown tool: docs\_delete". The access decision lives in the gateway config, not in the server.

In an enterprise, that lets an admin curate not only which MCP servers are approved, but which tools on them. It matters most for servers you don't control, where the tool list is the vendor's, not yours to edit.

There are a number of more features within agentgateway such as logging, observability, and guardrails. We'll dig more into those.

If you were handed a vendor's MCP server tomorrow, which of its tools would you cut first?

## Post 14: Gateway, endpoint, network: you need all three

*Originally posted 2026-10-04 · [original post](https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7512517977380937728)*

In Post 13 (<https://lnkd.in/p/gF6HWJdX>) I showed the #MCP gateway as a policy enforcement point (PEP), which is a component of our #ZeroTrust architecture. Yet the #MCP gateway isn't enough on its own. It's one of three controls, and you need all three: the gateway, endpoint controls, and network controls.

Here's the thinking. I put MCP servers in three groups.

- One: servers you or your org build and expose. Lower risk. You write them, you maintain them, you expose what you choose.

- Two: servers you consume from SaaS vendors. Plenty of SaaS products now expose an MCP server. Some risk, because you get what the vendor ships, and you may not want to consume all of it.

- Three: arbitrary servers, built by people for their own use or found on the internet. High risk. Without controls in place, anyone can connect to anything.

Last post I showed the MCP gateway curating which servers and which tools get exposed. That's the first control, and it creates the approved path. But a gateway only controls traffic that goes through it, and nothing stops anyone from taking another path. That's what the other two are for.

Endpoint controls. Nothing in the gateway stops me from writing my own .mcp.json and pointing my agent straight back at the raw MCP servers. That defeats the whole purpose. Endpoint management can detect, block, or remove local, unsanctioned MCP configs, and some agents ship their own admin policy for which servers they'll load. But coverage varies by agent, and config can arrive through files, flags, or commands. This layer leaks.

Network controls. So you need the third. In a #ZeroTrust architecture, egress is explicitly allowed and unapproved egress is blocked. Apply that to MCP: with default-deny egress, clients can't reach MCP servers except through the gateway. That blocks unapproved destinations without decrypting anything. Seeing and blocking individual MCP calls takes TLS inspection on top.

The network layer has its own blind spot. It only sees traffic that crosses the network, and an agent's conversation with a local server it launches itself over stdio never does. That one is the endpoint layer's job.

Gateway, endpoint, network. Take any one away and there's a way around. Same lesson as any chokepoint in a zero trust design: a control people can route around isn't a control.

If someone in your org added their own MCP server today, how would you find out?
