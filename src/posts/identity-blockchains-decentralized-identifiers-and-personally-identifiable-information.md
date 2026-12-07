---
title: "Identity Blockchains - Decentralized Identifiers - and Personally Identifiable Information"
date: 2018-11-10
tags: [blockchain, security]
summary: "Why the claim that blockchains are bad for identity because of personal data is wrong: decentralized identifiers keep PII off the ledger."
source: linkedin
---
Really quick post...

I've heard some really smart people in Blockchain make some ignorant comments about identity such as blockchains are not good for identity because they store personally identifiable data on the ledger. In this podcast episode specifically, the speaker makes a comment that Blockchain is only good for cryptocurrency and it is not good for refugees or other use cases because it is manual entry and puts personally identifiable data in a distributed database / ledger. https://podcast.bitcoin.com/e507-Trust-Machine-by-Alex-Winter-Part-1

The speakers are absolutely wrong about that on two points.

### 8.2 Keep Personally-Identifiable Information (PII) Off-Ledger

If a DID method specification is written for a public ledger or network where all DIDs and DID Documents will be publicly available, it is STRONGLY _RECOMMENDED_ that DID Documents contain no PII. All PII should be kept off-ledger behind service endpoints under the control of the entity. With this privacy architecture, PII may be exchanged on a private, peer-to-peer basis using communications channels identified and secured by key descriptions in DID records. This also enables entities and relying parties to implement the [GDPR](https://en.wikipedia.org/wiki/General_Data_Protection_Regulation) [right to be forgotten](https://en.wikipedia.org/wiki/Right_to_be_forgotten), as no PII will be written to an immutable ledger.

https://w3c-ccg.github.io/did-spec/
