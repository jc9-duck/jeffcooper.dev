---
title: "Layered Security in AWS: Lessons from a Secure Building"
date: 2024-09-24
tags: [security, cloud, architecture]
featured: 1
summary: "Why IAM and resource policies work like layered locks on a building, and what a vendor's insecure product taught me about it."
canonical_url: https://www.linkedin.com/pulse/layered-security-aws-lessons-from-secure-building-jeff-cooper-hsdqc
source: linkedin
---
![Layered Security in AWS: Lessons from a Secure Building](/img/layered-security-in-aws-lessons-from-a-secure-building/hero.jpg)

I was on a call with a security vendor this week and was quite appalled to discover several glaring holes in what was supposed to be a secure product. While I won't name names—this is a teachable moment, not a naming and shaming—I want to highlight some fundamental security principles that were overlooked.

Protecting AWS resources involves multiple layers, much like securing a building. There are at least three key components:

1\. Identity and Access Management (IAM) Policy

2\. Resource (Bucket) Policy

3\. Customer Master Key (CMK) Key Management Service (KMS) Key Policy

For this discussion, I'll use Amazon Simple Storage Service (S3) as an example, but these principles apply to other resources as well.

 **IAM Policy: The Access Badge**

In AWS, all access requires a policy. Think of the Identity and Access Management (IAM) policy as an access badge for a building. As a best practice, policies are assigned to roles—much like badges are assigned to employees based on their job functions.

Every access scenario starts with an "Implicit Deny," meaning that unless there's an "Explicit Allow" (a specific "Allow" policy statement), access is denied. In our building analogy, no one gets into any room without the proper badge.

Specific to S3, any user, group, or role needs to have S3 permissions. Following the principle of least privilege, permissions should be granted based on specific API actions required for the job (S3 API Actions [https://docs.aws.amazon.com/AmazonS3/latest/API/API\_Operations\_Amazon\_Simple\_Storage\_Service.html](https://docs.aws.amazon.com/AmazonS3/latest/API/API_Operations_Amazon_Simple_Storage_Service.html)).

**A good policy follows the "PARC" model:**

\- **_P_**rincipal: Who is performing the action (the person with the badge).

\- **_A_**ction: What actions are being performed (opening doors, accessing files).

\- **_R_**esource: Upon which resources are the actions being performed (specific rooms or data).

\- **_C_**ondition: Under what conditions (time of day, security clearance level).

The Effect is either Allow or Deny. It's important to note that an explicit Deny action overrides any Allow—even if someone has a badge that grants access, a deny rule is like a locked door that won't open.

 **Resource Policy: Room-Specific Security**

A Resource Policy is akin to room-specific security rules. Even if your badge (IAM policy) grants you access to the building, certain rooms might have additional locks or require special permissions.

In AWS, a Resource Policy (like an S3 bucket policy) can Allow or Deny access at the resource level. This combines with the IAM policy; if there's no IAM policy, the Resource Policy can still explicitly allow access.

As a best practice, every S3 bucket should have a bucket policy that only allows intended access—adding another layer of defense, like a secured room within a building. This acts as "belt and suspenders" or "layers of defense."

 **CMK KMS Policy: The Vault's Combination Lock**

The Customer Managed Key (CMK) Key Management Service (KMS) Policy is the vault's combination lock within our building. Even if your badge grants access to the building and you have the key to the room (IAM and Resource Policies), you still need the combination to open the vault (CMK policy).

When a resource like an S3 bucket is encrypted with a Customer Managed Key (CMK) in Key Management Service (KMS), a specific key policy governs access. Even if the IAM and bucket policies grant access, the CMK policy can deny the IAM principal the ability to decrypt the data—resulting in no access. (Note they technically can access the bucket, but not decrypt the data, so there is a different error code generated, but the net effect is the inability to access data)

 **Bringing It All Together: The Security Gauntlet**

Think of these three constructs as layers that all must grant permission—the "AND" logic, not "OR." In AWS security best practices:

\- IAM Policy: Assign least privilege policies to roles using the PARC model.

\- Resource Policy: Apply least privilege at the resource level (bucket policies), also using PARC.

\- CMK KMS Policy: Use Customer Master Keys with specific key policies for an additional security layer, again following the PARC model.

An explicit Deny policy in any of the statements negate any Allow.

This multi-layered approach ensures that even if one layer is compromised, others continue to protect your resources—just like multiple security checkpoints in a highly secure building.

**Final Thoughts**

Understanding how these policies interact is crucial for securing your AWS environment. Don't stop at the first layer; ensure you're implementing all levels of security to protect your data comprehensively.

**Further Reading**

You should be familiar with this in general, and if you ever decide to take the AWS Security Specialty Certification Exam, you need to know it forwards and backwards:

\- IAM Policy Evaluation Logic

([https://docs.aws.amazon.com/IAM/latest/UserGuide/reference\_policies\_evaluation-logic.html](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html))

\- Amazon S3 Security Best Practices ([https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html))
