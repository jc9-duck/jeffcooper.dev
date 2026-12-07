---
title: "My recertification experience on AWS DevOps Engineer Pro exam"
date: 2026-01-15
tags: [cloud, learning]
summary: "What recertifying on the AWS DevOps Engineer Professional exam was like, with study tips and a candid take on who the cert is for."
canonical_url: https://www.linkedin.com/pulse/my-recertification-experience-aws-devops-engineer-pro-jeff-cooper--nhtec
source: linkedin
---
![My recertification experience on AWS DevOps Engineer Pro exam](/img/my-recertification-experience-on-aws-devops-engineer-pro-exam/hero.jpg)

I re-certified on the AWS DevOps Engineer Professional this week. I wanted to share a few thoughts on study tips and preparation, what felt different this year versus when I initially took it three years ago, and a candid critique of who this cert is really for (and who might want to skip it).

People keep asking, “Was it hard?” Apology in advance, but… it depends. With AWS exams, the services you use regularly are often pretty straightforward. What gets “hard” is the edge cases, and the services you don’t touch as often. For me, the AWS-native developer tooling was hard because I’m not using it daily. Contrast that with Solutions Architect Pro or Security Specialty, which sit closer to my core work, so they feel less “hard” to me, mostly due to familiarity. I don’t think AWS intentionally makes these exams hard, but they do make them thorough, and the scenarios tend to be real-world.

On study: since this was a re-cert, I wasn’t starting from scratch. I referred back to [Adrian Cantrill](https://www.linkedin.com/in/adriancantrill?miniProfileUrn=urn%3Ali%3Afs_miniProfile%3AACoAAADzc8ABQKJ6pL-9HSFWHhSrjsleLr6tBZU) [learn.cantrill.io](https://www.linkedin.com/company/learn-cantrill-io/) video series, which is still my go-to and best bang for the buck, best use of time. I also used [Tutorials Dojo](https://www.linkedin.com/company/tutorials-dojo/) 🇵🇭💪and [Neal K. Davis](https://www.linkedin.com/in/nealkdavis?miniProfileUrn=urn%3Ali%3Afs_miniProfile%3AACoAAAsq7qMBw0-gVHS9KwIarAiaVM8a6ibALUI) practice exams. They were helpful and do a good job simulating the type of questions and level of complexity you’ll see.

I’ll add: I’ve used this same combo for all of my AWS certs (Solutions Architect Pro, DevOps Engineer Pro, Network Specialty, Security Specialty, and the Associate-level ones). Cantrill’s series gets you well prepared, and if you can consistently pass the Tutorials Dojo and Neal Davis practice tests, you’ll be in good shape. I also tend to score pretty close on the actual exam to what I average on the practice ones, so for me they have the same “exam level” feel.

I found a ton of value in Google #NotebookLM, especially over the past several weeks. I had several hour-plus road trips, so I created podcasts of study material and was able to get a lot of final review in that way.

Now, what changed since I originally took it: the exam felt more container workload heavy this time around, with more questions on EKS/ECS configuration, EKS performance/monitoring/scaling, and EKS troubleshooting.

I also noticed a shift in the observability angle. When I took it three years ago, the EventBridge moniker and the CloudWatch Events rebrand had just happened, and I don’t recall seeing many questions. This time there was more focus around CloudWatch Logs versus EventBridge, and I had a question involving custom EventBridge events (which is distinctly “EventBridge”).

One calibration note on practice exams: while they were good, they weren’t as EKS heavy as the actual exam felt. If you know the services you’ll be ok, but just noting the difference.

Now my critique, and I’ll frame it carefully because I don’t think AWS is being unfair here.

The AWS DevOps Engineer Pro exam guide breaks the test into six domains:

-   Domain 1: SDLC Automation 22%
    
-   Domain 2: Configuration Management and Infrastructure as Code 19%
    
-   Domain 3: Monitoring and Logging 15%
    
-   Domain 4: Policies and Standards Automation 10%
    
-   Domain 5: Incident and Event Response 18%
    
-   Domain 6: High Availability, Fault Tolerance, and Disaster Recovery 16%
    

That breakdown matters because Domains 1 and 2 are a combined **_41%_** of the exam. And because AWS tests those domains using AWS-specific components (Code Pipeline, CodeBuild, CodeDeploy, CloudFormation), a big chunk of the exam is anchored to tools I don’t use in my day job, and frankly haven’t personally seen widely used across the multi-cloud environments I’ve been part of. Restated: for me, it’s reasonable to expect roughly 2 out of every 5 questions to land in an area where my experience is mostly labs and small side projects, not real-world repetition.

To be clear, this isn’t AWS being unfair. If AWS is going to certify “AWS DevOps Pro,” it makes sense they test deeply on AWS-native services. The gap is more about industry patterns: even plenty of AWS-heavy organizations still run their SDLC, CI/CD, and configuration management through non-AWS tooling (GitHub/GitLab/Jenkins/Terraform, etc.). So the exam can be completely reasonable and still feel less applicable depending on what your shop standardizes on.

Net: if you’re an AWS DevOps engineer operating deeply in the AWS ecosystem, this is probably a great cert and a good signal. If your world is more “AWS workloads, but enterprise SDLC tooling,” you can absolutely pass, but go in eyes open. You’re going to commit to a meaningful amount of learning primarily for the sake of the exam, not because it mirrors what you do every week.

Curious how this compares to others: in your org, are you actually using AWS-native CI/CD and IaC in production, or is it mostly GitHub / GitLab / Jenkins / Terraform driving the train?

#AWS #DevOps #CloudSecurity #Architecture #ContinuousLearning
