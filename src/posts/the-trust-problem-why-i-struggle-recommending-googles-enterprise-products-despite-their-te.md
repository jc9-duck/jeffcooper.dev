---
title: "The Trust Problem: Why I Struggle Recommending Google's Enterprise Products Despite Their Technical Excellence"
date: 2026-03-14
tags: [cloud, security]
summary: "Why technical excellence isn't enough for me to recommend Google's enterprise products when the trust foundation isn't there."
canonical_url: https://www.linkedin.com/pulse/trust-problem-why-i-struggle-recommending-googles-jeff-cooper--hcnic
source: linkedin
---
![The Trust Problem: Why I Struggle Recommending Google's Enterprise Products Despite Their Technical Excellence](/img/the-trust-problem-why-i-struggle-recommending-googles-enterprise-products-despite-their-te/hero.jpg)

Saturday Morning Musings ☕️

Over the past several weeks, I've been documenting Google's surveillance capitalism business model. I've explained how they monetize your data, how they extended that model to wearables, and how the entire system is built on extraction rather than service.

I've also been divorcing myself from Google's ecosystem. I don't use Google search anymore. I've moved off Chrome. I've migrated almost everything out of Gmail and Google authentication. It's been a deliberate, time-consuming process.

But there's one spot where Google has the market cornered and there's no viable alternative: YouTube. And there's another area where Google has built something genuinely excellent: Google Cloud Platform.

This creates a professional problem for me. As a security architect, I'm regularly asked to evaluate cloud providers and make recommendations. And I keep running into the same question: How am I supposed to trust Google with my organization's cloud infrastructure and security when they've been so demonstrably untrustworthy with everything else?

The Technical Excellence Problem

Let me be clear about something up front. Google Cloud Platform is really good. For certain types of workloads, it's a market leader. Their infrastructure is technically impressive. Their innovation in areas like Kubernetes originated at Google and they open-sourced it. The platform works.

Beyond GCP itself, Google has made strategic acquisitions that strengthen their enterprise offering. They bought Looker, a powerful data analytics platform. They acquired Mandiant, a leader in cybersecurity and threat intelligence. And as of March 11, 2026, they closed their acquisition of Wiz, giving them one of the most comprehensive cloud security platforms available.

From a purely technical standpoint, these are compelling products. Mandiant has the technical capability to collect enormous amounts of business telemetry to provide security intelligence. Wiz has the technical capability to read and analyze every aspect of your cloud workloads, even those not hosted on GCP. These capabilities are exactly what enterprises need.

But here's the problem. All of these products require trust. You're handing Google the technical capability to access your critical infrastructure, your security data, your business operations. And Google's track record on respecting boundaries around technical capabilities is, to put it mildly, problematic.

The Pattern of Broken Trust

Let me give you a concrete example that perfectly illustrates why this matters.

During the Street View mapping project, which was already controversial because Google was photographing people's homes and businesses without explicit consent, something else was happening that Google never disclosed. The Street View vehicles weren't just taking pictures. They were also collecting data from unsecured WiFi networks as they drove past.

In 2010, when German regulators started asking questions, Google initially denied collecting any payload data. Then they admitted to collecting "fragments." Then they acknowledged they had actually collected entire emails, passwords, URLs, and personal information. In total, Google vacuumed up 600 gigabytes of data from unsecured WiFi networks across 30 countries over three years.

To put 600 gigabytes in context: in 2010, most home internet users had monthly data caps of 250 gigabytes. Google collected more than two months of typical household internet usage worth of data from WiFi networks that weren't theirs, from people who never consented, across three years of systematic collection.

Google claimed this was a mistake. An engineer had written code in 2006 that collected this data for an experimental project, and when the Street View team needed WiFi mapping capability a year later, they accidentally included that code in their software. Project leaders didn't want it, didn't know about it, completely innocent mistake.

Except that wasn't true either. The FCC investigated and found that the data collection was deliberate. The engineer, Marius Milner, had made a conscious software design decision to collect this data and had documented it in the project design documents. His supervisors knew about it.

This wasn't an accident. This was Google doing something they weren't supposed to do, lying about it when caught, minimizing it when the lie didn't hold, and only admitting the full truth when investigators forced them to.

Canada's Privacy Commissioner found that the data Google collected included emails and the names, addresses, and phone numbers of people with specific medical conditions. That's not "fragments." That's intimate personal information collected without consent, retained without disclosure, and lied about when discovered.

Now, Google wants me to trust them with my organization's cloud infrastructure.

The Structural Problem

Here's where the corporate structure matters. Google Cloud Platform isn't a separate company. It's a division of Google LLC, which is wholly owned by Alphabet Inc. GCP, YouTube, Google Search, Android, and the entire advertising apparatus all sit under the same corporate entity, report to the same leadership, and operate under the same institutional culture.

When Google says "we won't use your GCP data for advertising," that's a policy decision, not a structural separation. Policies can change. Terms of service can be updated. What was never supposed to happen can happen anyway, just like Street View WiFi collection.

There's no corporate firewall between the ad-funded surveillance business and the enterprise cloud business. They're divisions of the same company, under the same CEO, answering to the same board, optimizing for the same shareholders.

And we've seen this pattern before within Google. When they bought Nest in 2014, they initially agreed to keep Nest operating independently with separate data. By 2018, they folded Nest back into Google's home devices unit and in 2019 discontinued the 'Works with Nest' program, effectively integrating Nest data into Google's broader ecosystem. The separation they promised didn't hold.

When they acquired Fitbit in January 2021, they promised health data wouldn't be used for advertising. But the fundamental structure remains the same: one company, multiple business units, policy promises instead of structural separation.

What They're Asking You to Trust

Let's be specific about what trusting Google with enterprise products actually means.

With GCP, they're asking you to trust that they won't use your application data, your user information, your business intelligence to train their models or target advertising. They have the technical capability to do so. They're asking you to believe that the same company that collected WiFi data it said it wouldn't collect will respect the boundaries around your cloud workloads.

With Mandiant, they're asking you to trust them with massive amounts of security telemetry from your organization. Every network flow, every security event, every threat indicator. They have the technical capability to incorporate this into their broader data operations. They promise they'll only use it for security purposes. You're supposed to believe this because their motto used to be "Don't be evil."

Except they dropped that motto. It's not even in their code of conduct anymore. Now it's "Do the right thing," which is somehow less reassuring.

What I'm Not Saying

I want to be clear about something important. I am not accusing Google of currently harvesting customer data from GCP, Looker, Mandiant, or Wiz. I hope they never do such a thing. I have no evidence that they're violating the boundaries they've established for these enterprise offerings.

What I am pointing out is the technical capability these products create, combined with a well-documented track record of Google doing exactly this kind of boundary violation in their other business ventures. Collecting data they said they wouldn't collect. Reversing promises they said were permanent. Integrating data sources they said would remain separate.

Think of this like a prospectus warning: past performance is no guarantee of future returns, but it can be telling. Google's past performance with customer data boundaries should inform how we think about the technical capabilities we're handing them.

The question isn't whether they're abusing these capabilities now. The question is whether I can confidently trust they won't abuse them in the future, given what they've done in the past.

When Google asks enterprise customers to trust them with critical infrastructure and security data, they're essentially saying "trust us in light of everything you know about us, including what we've done before." That's a harder ask than they seem to recognize.

The Wiz Acquisition

With the Wiz acquisition that recently closed, Google now has the technical capability to read and analyze every aspect of your cloud infrastructure, regardless of where it's hosted. Wiz can see your AWS workloads, your Azure deployments, your on-premise systems. That's the entire point of the platform, and it's what makes Wiz so powerful.

I met with Wiz very early on, when co-founder Yinon Costica was still giving the sales pitch demos himself. I've worked with Raaz Herzberg and other leaders there. I've watched how they've built the company. They say what they're going to do, then they do it. They operate with integrity. They're a true model of how any company—and certainly a security company—should operate.

This is why the acquisition troubles me so much.

I don't doubt that Wiz's co-founders will have senior roles and influence. But they're now operating within Google's institutional structure, reporting to Google's executive leadership, answerable to Alphabet's board. The same governance structure that approved the Street View WiFi data collection. The same leadership that reversed the Nest data separation promise. The same board that has repeatedly prioritized data extraction over stated boundaries.

Wiz's integrity as an independent company doesn't transfer automatically now that they've become a Google subsidiary. Individual integrity doesn't override institutional incentives. And Google's institutional incentives have been clearly demonstrated over the past 15 years.

I wish Wiz had stayed independent and just gone public on their own. Not because I doubt the founders' integrity, but because I've seen what happens when companies with integrity get absorbed into institutions with different values. The institution wins. Not always immediately, but eventually.

The Employee Context

I want to be clear about something. I've worked with Google Enterprise for 15 plus years. I have Google account team cadence meetings. I've been to Mountain View for briefings. The individual Googlers I've worked with are good people operating with integrity.

This isn't about individual employees. It's about institutional decisions made by executive leadership and the board. Good people working within a flawed institutional structure still produce problematic outcomes. The structure matters more than individual virtue.

That's what makes the Wiz situation particularly difficult to watch. I know the people there. I know they have integrity. But integrity at the employee level doesn't change the institutional incentives at the top.

The Case for Breaking Them Up

This is why I keep coming back to the same conclusion. Google should be broken up into separate companies: the ad-funded surveillance business and the enterprise services business.

These are fundamentally incompatible business models operating under one roof. The surveillance business optimizes for data extraction and behavioral prediction. The enterprise business requires trust and data protection. You cannot be excellent at both while operating as a single entity under unified leadership.

The ad-funded Google would include Search, YouTube, Android with its advertising integrations, and the entire behavioral prediction apparatus. Let them optimize for engagement and monetization. Make it clear to users that these are ad-supported services where you are the product.

The enterprise Google would include GCP, Workspace, Mandiant, Wiz, and Looker. Products where customers pay for service, own their data, and aren't the raw material for someone else's prediction factory. Create actual structural separation, not just policy promises.

This isn't unprecedented. We've broken up companies before when their business models created irreconcilable conflicts (e.g. AT&T).

Google's situation is similar. The surveillance capitalism business model creates institutional incentives that are incompatible with the trust required for enterprise services. You can have one or the other. You can't have both in the same company and expect people to believe the walls between them will hold.

The Professional Dilemma

So here's where I am as a security architect making procurement recommendations.

Google Cloud Platform is technically excellent. For certain workloads, it genuinely is the best option. Mandiant is a strong security platform. Wiz is phenomenal. On pure technical merit, these products deserve consideration.

But I can't separate the technical excellence from the institutional track record. The Street View WiFi scandal wasn't an isolated incident. It's part of a pattern. The Nest data integration reversal. The Fitbit acquisition and subsequent data policies. The consistent prioritization of data extraction over user trust.

When I'm evaluating whether to recommend GCP for an organization's critical workloads, I'm not just evaluating the platform's capabilities. I'm evaluating whether I trust Google to honor the boundaries they claim exist between their enterprise products and their surveillance apparatus, given the technical capabilities these products create.

And based on their track record, I struggle with that. I'm genuinely conflicted. The technical excellence is real. The institutional track record is also real. And I can't pretend the second doesn't matter just because the first is impressive.

That doesn't mean organizations won't use GCP. Many will, and for some it may be the right technical choice. But the decision should be made with eyes open about what you're trusting and who you're trusting it to.

Google is asking you to believe that despite everything they've done in their consumer products, despite the documented pattern of collecting data they said they wouldn't collect, despite the Terms of Service changes that eliminated protections they said were permanent, your enterprise data will be different. This time they really mean it.

Maybe they do. Maybe the walls between GCP and the ad business are real and will remain real. Maybe Mandiant will stay focused on security and never become another data source for Google's behavioral models. Maybe Wiz will retain its independence and integrity now that it's part of Google.

But when I look at the Street View cars collecting WiFi data they swore they weren't collecting, I have to ask myself: Why would this time be different?

What Needs to Change

Until Google structurally separates these businesses, the trust problem remains. Policies aren't enough. Promises aren't enough. We need actual corporate separation where the enterprise business cannot, by design, feed the surveillance business.

This isn't about punishing Google. It's about creating a structure where trust is possible. Where enterprise customers can use excellent technical products without wondering whether their data will eventually end up in the same data extraction machinery that powers the ad business.

Right now, that certainty doesn't exist. And until it does, every recommendation I make about Google enterprise products comes with an asterisk: the technology is excellent, but the institutional track record makes trust difficult.

That's not a comfortable position for someone whose job is to help organizations make sound technical decisions. But it's the honest one.

And sometimes honesty means acknowledging that technical excellence isn't enough when the foundation of trust isn't there.
