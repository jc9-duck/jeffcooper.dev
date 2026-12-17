---
title: "The confused deputy just joined your channel"
date: 2026-12-17
tags: [ai, security]
summary: "Shared team AI bots run under their own credentials, so they can answer with data the person asking isn't entitled to; here is what to check before launch."
---
Two coworkers, two different sets of data access, one shared AI bot. Whose access wins?

Meta's Muse. OpenAI's dots. Claude Duet. Grok Bot. Devin Bots. Even if you have not used one yet, the names are getting familiar. AI bots are moving from demo to coworker.

The personal version acts as you, with your permissions and nothing more. Team versions work differently. The documentation I reviewed for several of these products describes a shared agent that works under its own identity and credentials, scoped to a channel or a bot, not to whoever happens to be asking.

Picture a team bot connected to datasets A, B and C. One team member is entitled to A. Another is entitled to B. Neither is entitled to C. Both can ask the bot a question, and the answer can draw on all three.

That is not a bug. At least one vendor describes it as intended, and its own guidance is to keep broad, low-risk integrations in shared channels and personal tools in direct messages. The same vendor says it plans to add user-level checks on top.

It still deserves attention. Security teams call this pattern the confused deputy: a trusted program that holds permissions the person asking does not. Enterprises already enforce user-level entitlements in the identity provider and the data layer. A shared bot can sit outside them unless someone rebuilds that check for the agent. And when the bot acts, audit logs can end up naming the bot, not the person who asked.

Done carefully, it works. The burden simply moves to whoever configures the bot: confirm that everyone in the channel is cleared for everything the bot can reach. That is a lot to ask of a manual process while adoption moves this fast.

These bots are genuinely useful, which is why adoption will likely be fast. My concern is the sequence, not the technology. In my post earlier this week, I argued that AI capability is moving faster than the ecosystem built to secure it. A shared bot is what that looks like in practice: the capability ships first, and the controls built for team use are still maturing, with each vendor solving them a little differently.

If you are rolling out team bots, three questions before launch: What can the bot reach? Who is in the channel? Does anything check the person asking, or only the bot?

How is your organization handling the user-level check today?

Opinions are my own.

## The diagram

Personal vs. team bot, and where the check runs. [Download the diagram (PDF)](/img/the-confused-deputy-just-joined-your-channel/personal-vs-team-bot.pdf).

<embed src="/img/the-confused-deputy-just-joined-your-channel/personal-vs-team-bot.pdf" type="application/pdf">
