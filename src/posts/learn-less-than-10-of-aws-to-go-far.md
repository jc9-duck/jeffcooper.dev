---
title: "Learn Less Than 10% of AWS to Go Far"
date: 2026-03-12
tags: [cloud, learning, architecture]
summary: "The 18 AWS services to learn first, from VPC and EC2 to S3 and IAM, out of more than 200."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7437868298035187712
source: linkedin
---
Over 200 Amazon Web Services (AWS) services. You need to learn less than 10% of them to go far.  
This week in NPower's Cloud Fundamentals session, students eyeing the AWS Solutions Architect Associate track asked the right question: "What do I actually need to learn?"  
Honest answer: 18 services. Start here.  
VPC — networking, public/private subnets, routing  
Route 53 — DNS and routing policies (failover, weighted, latency-based)  
EC2 — compute, plus a working feel for Linux underneath  
EBS — block storage attached to EC2  
S3 — object storage  
CloudFront — CDN and edge caching, integrates tightly with S3 and your load balancer  
ELB — load balancing (know both ALB and NLB)  
Auto Scaling Groups — the engine behind resilience and elasticity; pairs directly with EC2 and ELB  
IAM — identity, policies, and the permissions model (this one will save you or haunt you)  
CloudTrail — AWS's audit log  
CloudWatch — operational monitoring  
SNS — simple notification service  
SQS — simple queue service; skews developer, but the SNS to SQS fan-out pattern is all over the SAA exam and real-world architecture  
RDS — relational/SQL database  
DynamoDB — NoSQL database  
EKS — Kubernetes on AWS (assumes some K8s background; if you're new, start with ECS first)  
Lambda — serverless / functions-as-a-service (bonus: learn enough Python to run something on it)  
KMS — key management and encryption  
Solid on these 18? You can pivot almost anywhere.  
Security track: go deep on locking each one down. Solutions Architecture: focus on how they connect to build systems. SRE/DevOps: automate them for uptime and resilience.  
The AWS service catalog is enormous on purpose - but don't be thrown off by it. Focus on the basics.  
What would you add to this list?
