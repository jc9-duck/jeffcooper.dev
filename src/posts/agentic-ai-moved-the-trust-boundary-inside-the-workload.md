---
title: "Agentic AI Moved the Trust Boundary Inside the Workload"
date: 2026-11-20
tags: [ai, security, cloud]
featured: 5
summary: "Workload security has always moved the trust boundary, and agents now put it inside the workload itself."
canonical_url: https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7529573419911319553
source: linkedin
---
Every era of workload security moved the trust boundary. Agentic AI just moved it inside the workload.

For years, the job was easy to describe: protect the workload from what's outside it.

Standalone servers: one box, one owner. Host agents, heuristics, a firewall at the edge.

Virtualization: neighbors now share hardware in your datacenter. Still one org, so the neighbor was at least a coworker.

Public cloud: neighbors are strangers and the operator is a third party. Isolation at the hypervisor became the protection, and ephemeral cloud native workloads often dropped in-guest security agents altogether.

Notice the pattern. Each step changed who might be hostile, but the hostile party was always outside the workload.

Agents break that. There's now an insider: something that reasons, writes and runs its own code, and holds real credentials and tools. It can be steered by a poisoned document, a malicious tool, or a prompt injection. No malice required. Just a confused deputy moving at machine speed.

So the question flips. Not only "how do I keep bad things out?" but "what stops the thing inside from reaching the host, the other tenants in the pool, or the outside?"

That's why sandboxing is getting a hard look. Firecracker microVMs, gVisor's user-space kernel, Kata Containers (lightweight VMs behind a container interface), and confidential VMs with hardware attestation each draw the line in a different place. Each trades off security, performance, boot time, scale, and cost.

Add GPUs and it gets harder. Some approaches pass the whole GPU through to a VM, others proxy calls to the driver, and not every option handles GPUs cleanly yet. The ecosystem is still taking shape.

I'm digging into this now and will share more as I learn. Next up for me: how some of this isolation is moving down into the hardware itself.

If you're running agents: where have you drawn the boundary, and what's it made of?
