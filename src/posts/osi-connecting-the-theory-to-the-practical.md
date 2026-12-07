---
title: "OSI - Connecting the Theory to the Practical"
date: 2023-10-24
tags: [architecture, learning]
summary: "How the OSI model maps to real cloud and security choices, from network versus application load balancers to API gateways."
canonical_url: https://www.linkedin.com/pulse/osi-connecting-theory-practical-jeff-cooper-v9awf
source: linkedin
---
![Image Source - https://indianprinterpublisher.com/wp-content/uploads/2019/05/Cloud.jpg](/img/osi-connecting-the-theory-to-the-practical/hero.jpg)

[Kinsey Parham](https://www.linkedin.com/in/kinseyparham?miniProfileUrn=urn%3Ali%3Afs_miniProfile%3AACoAABd21YUB4i5JP1jo8gGtfPlyJ9ukKiUeTrE) recently posted an article on the OSI Model [https://www.linkedin.com/feed/update/urn:li:activity:7120783173684236288/?updateEntityUrn=urn%3Ali%3Afs\_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7120783173684236288%29](https://www.linkedin.com/feed/update/urn:li:activity:7120783173684236288/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7120783173684236288%29). When I first learned the OSI model, I thought "Great, but what does this mean?". This brief article connects the OSI to several practical Cloud and Security concepts. We'll briefly examine Network vs. Application Load Balancers, API Gateway, and Security and the "Network" vs. the "Application" level.

TL;DR - you need to understand what problem you are trying to solve, what OSI Model layer the problem lives in, and which applicable service(s) also live on that same model layer and can address the problem.

**Load Balancers**

AWS offers two types of Load Balancers, Application ([https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html)) and Network ([https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html)). While the functionality of both load balancers is similar - they take incoming traffic then route them to a target, "WHERE" they work is different. From the referenced AWS docs: "An Application Load Balancer functions at the application layer, the seventh layer of the Open Systems Interconnection (OSI) model" and "A Network Load Balancer functions at the fourth layer of the Open Systems Interconnection (OSI) model. It can handle millions of requests per second."

What does this mean? For the Network load balancer, it effectively routes to IP addresses- extremely fast. For the Application Load Balancer, it can do more. Because it works at "Layer 7", the Application Load Balancer can understand and interpret protocols such as HTTP. This means you can route traffic based on paths e.g. "[http://foo/blog](http://foo/blog)" can route traffic to a WordPress server and "[http://foo/images](http://foo/images)" can route traffic to a S3 target hosting images. ALB understands HTTP Headers, Responses, and more.

So "WHERE" the load balancer works in the OSI model affects "HOW" it works - what it can do and what it can "see" in a packet.

**API Gateway**

The AWS API Gateway is a key component to modern architecture ([https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html](https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html)). API Gateway works on OSI Model Layer 7. meaning it can process HTTP. As you begin working with the API Gateway, you will quickly come to know that it can process the various HTTP methods (e.g. GET, POST, PUT, PATCH, DELETE) and then process each method differently. Again, this works because it operates at Layer 7 where HTTP operates.

**Security**

Two AWS network primitives are the Network Access Control List (NACL) and the Security Group. Think about when you configure these. In which OSI Model Layer do they operate? Right Layer 4 as they deal with TCP, UDP, Source IP, Destination IP, Source Port, and Destination Port. While Security Groups list "HTTP", "SSH", and other common protocols as options, this is for convenience (primarily to set the port) and not because they understand the protocol.

AWS also offers a set of security services WAF and Shield. ([https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html)). Let's take a quick look:

_WAF_

Web Application Firewall operates at OSI Model Layer 7. As such, it processes HTTP and protects services such as CloudFront Distribution, API Gateway REST API, Application Load Balancers (note NOT Network Load Balancers), and other Layer 7 services (ref link above).

_Shield_

"AWS Shield provides protection against distributed denial of service (DDoS) attacks for AWS resources, at the network and transport layers (layer 3 and 4) and the application layer (layer 7)"(ref link above). Because Shield operates at multiple levels, it can understand attack patterns that occur at these various levels and can protect EC2, Elastic Load Balancers (both Application and Network), CloudFront, Route 53 hosted zones, and Global Accelerator.

**Summary**

The OSI Model is theoretical, but it drives the practical. Network protocols and services are built around this framework. The "layer" at which a network service is built dictates how it can operate - what it can do, what it cannot do. When designing cloud applications and security services, ensure you understand what problem you are trying to solve, "where" the problem lives in the OSI Model, and ensure the services you are employing also "live" at that model layer.
