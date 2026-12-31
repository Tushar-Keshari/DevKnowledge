---
slug: system-design-foundations
title: System Design Foundations
category: System Design
description: Study the core requirements, scaling concepts, and architectural trade-offs behind system design.
updated: Updated Sep 24, 2026 · 12 min read
published: 2026-09-24
author: Tushar Keshari
order: 18
---

# System Design Foundations

> Practical system-design notes with examples, failure modes, diagrams, and further reading. Each topic below is independently summarized, not copied from an article.

![System Design Foundations overview](images/web.png)

**Animation:** [Open the animated system design foundations walkthrough](animations/web.html). Animations are separate HTML because GitHub Markdown does not execute scripts.

## Requirements

**Concept.** Separate functional behavior from non-functional constraints and measurable SLOs.

**Concrete example.** Design checkout: create orders; p99 under 300ms at stated load.

**Design trade-off / common mistake.** Never choose a database before understanding access patterns.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Functional & Non-Functional

**Concept.** Functional requirements define behavior; non-functional ones define quality attributes and constraints.

**Concrete example.** Functional: upload image; non-functional: durable storage and 99.9% availability.

**Design trade-off / common mistake.** Vague words like fast or scalable are not testable.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Latency

**Concept.** Elapsed time for one operation, often measured as a distribution.

**Concrete example.** Measure request p50/p95/p99 separately for reads and writes.

**Design trade-off / common mistake.** Average latency hides tail behavior.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Throughput

**Concept.** Completed operations or bytes per unit time.

**Concrete example.** Measure successful requests/second under a defined workload.

**Design trade-off / common mistake.** Throughput at saturation can drop as latency rises.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## p95/p99 Percentiles

**Concept.** p99 is the value at or below which 99% of measured observations fall.

**Concrete example.** If p99 is 800ms, 1% of requests are slower than about 800ms.

**Design trade-off / common mistake.** Percentiles from separate services cannot simply be added.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Bottlenecks

**Concept.** The limiting resource or stage caps throughput.

**Concrete example.** DB connection pool saturates before CPU reaches full use.

**Design trade-off / common mistake.** Optimizing a non-bottleneck may not improve end-to-end performance.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Vertical vs Horizontal Scaling

**Concept.** Scale up by enlarging one node; scale out by adding nodes and partitioning workload.

**Concrete example.** Upgrade database memory vs add stateless API replicas.

**Design trade-off / common mistake.** Stateful components need data distribution and coordination.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Stateless Services

**Concept.** Requests do not depend on local process memory for durable session state.

**Concrete example.** Keep session tokens externally verifiable and data in shared storage.

**Design trade-off / common mistake.** Stateless application does not mean the system has no state.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## DNS

**Concept.** Resolves names to addresses or other records through caches and authoritative servers.

**Concrete example.** Client resolves api.example.com before opening a connection.

**Design trade-off / common mistake.** DNS TTL is not instant failover and clients may cache differently.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## TCP/TLS

**Concept.** TCP provides ordered reliable byte transport; TLS authenticates and encrypts the channel.

**Concrete example.** HTTPS/1.1 and HTTP/2 typically run over TLS/TCP; HTTP/3 uses QUIC/UDP.

**Design trade-off / common mistake.** TLS does not authorize application users by itself.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## HTTP

**Concept.** A request-response application protocol with methods, status codes, headers and caching semantics.

**Concrete example.** GET /products/7; POST /orders with idempotency key.

**Design trade-off / common mistake.** GET should be safe; POST is not inherently idempotent.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Load Balancers

**Concept.** Distribute traffic among healthy backends using policies and health checks.

**Concrete example.** Route requests to healthy Spring Boot instances.

**Design trade-off / common mistake.** Sticky sessions complicate scaling and failover.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## CDN

**Concept.** Serve cacheable content from edge locations near users.

**Concrete example.** Cache immutable JS assets with hashed filenames.

**Design trade-off / common mistake.** Personalized content must not leak through shared caches.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Caching Basics

**Concept.** Reuse expensive responses or computations in a cache for lower latency and backend load.

**Concrete example.** Cache product catalog entries with a short TTL.

**Design trade-off / common mistake.** Cache misses and stampedes can overload origin.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## TTL

**Concept.** A time-to-live limits how long an entry is considered fresh.

**Concrete example.** Expire a product listing after 60 seconds as a policy choice.

**Design trade-off / common mistake.** TTL is a staleness budget, not immediate invalidation.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Cache Invalidation

**Concept.** Update or remove cached data after authoritative state changes.

**Concrete example.** Invalidate product:42 on update, or version keys.

**Design trade-off / common mistake.** Concurrent writes can repopulate stale values.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Back-of-Envelope Estimation

**Concept.** Approximate QPS, storage, bandwidth, memory and peak factors before designing.

**Concrete example.** 1M requests/day is about 11.6 average requests/sec; peak can be much higher.

**Design trade-off / common mistake.** State assumptions and units; avoid treating average as peak.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## QPS Estimation

**Concept.** Queries per second approximates request volume per unit time.

**Concrete example.** 2.4M daily queries / 86400 ≈ 27.8 average QPS.

**Design trade-off / common mistake.** Separate read/write rates and traffic spikes.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Storage Estimation

**Concept.** Estimate records × bytes/record × retention × replication/overhead.

**Concrete example.** 10M records × 1KB ≈ 10GB raw before indexes/replicas.

**Design trade-off / common mistake.** Compression and indexing alter physical storage.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Bandwidth Estimation

**Concept.** Transfer rate = requests/sec × average bytes transferred.

**Concrete example.** 1000 req/s × 10KB ≈ 10MB/s payload before protocol overhead.

**Design trade-off / common mistake.** Include response/request directions and peaks.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Further reading and attribution

- [www.w3schools.com reference](https://www.w3schools.com/aws/aws_cloudessentials_ec2elasticloadbalancing.php)
- [developer.mozilla.org reference](https://developer.mozilla.org/docs/Web/HTTP/Guides/Overview)
- [developer.mozilla.org reference](https://developer.mozilla.org/docs/Web/HTTP/Guides/Caching)
- [aws.amazon.com reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)

**Image attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual, not an exact implementation specification.

**Scope:** Examples are educational, not production configuration defaults.
