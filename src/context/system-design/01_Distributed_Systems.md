---
slug: distributed-systems
title: Distributed Systems
category: System Design
description: Practical notes on distributed systems, failure modes, consistency, and resilience patterns.
updated: Updated Aug 5, 2026 · 12 min read
published: 2026-08-05
author: Tushar Keshari
order: 20
---

# Distributed Systems

> Practical system-design notes with examples, failure modes, diagrams, and further reading. Each topic below is independently summarized, not copied from an article.

![Distributed Systems overview](images/distributed.png)

**Animation:** [Open the animated distributed systems walkthrough](animations/distributed.html). Animations are separate HTML because GitHub Markdown does not execute scripts.

## Partial Failure

**Concept.** Only some nodes, requests, or network paths fail while the rest continue working.

**Concrete example.** Payment succeeds but confirmation times out; query status before retrying.

**Design trade-off / common mistake.** A timeout is not proof that the write did not happen.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Timeouts

**Concept.** A deadline limits how long a caller waits for a dependency; distinguish connect, read and end-to-end deadlines.

**Concrete example.** Set a total request budget and pass the remaining budget to downstream calls.

**Design trade-off / common mistake.** Too-short deadlines create false failures and retry storms.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## CAP Theorem

<!-- animation:cap -->

**Concept.** Under a network partition, a distributed data system cannot guarantee both linearizable consistency and availability for every request.

**Concrete example.** During a partition, reject some writes to preserve a single authoritative value, or accept writes that require reconciliation.

**Design trade-off / common mistake.** CAP does not say every system permanently chooses only two of three properties.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Consistency Models

**Concept.** A consistency model specifies which read/write histories clients may observe: linearizable, sequential, causal, eventual, etc.

**Concrete example.** A profile counter may be eventually consistent; an account balance often needs stronger coordination.

**Design trade-off / common mistake.** Database ACID consistency is different from distributed read consistency.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Read-your-writes

**Concept.** A client reading after its own successful write sees that write, even if other clients may still see stale data.

**Concrete example.** Route a user's post-update reads to the leader or carry a session version.

**Design trade-off / common mistake.** Ordinary eventual consistency does not promise this automatically.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Quorums

**Concept.** Read and write operations contact subsets of replicas to achieve a chosen consistency/durability tradeoff.

**Concrete example.** For N=3, R=2 and W=2 intersect, assuming the quorum protocol and replica model support the intended guarantee.

**Design trade-off / common mistake.** R+W>N alone does not guarantee linearizability under every failure/reconfiguration model.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Leader Election

**Concept.** Nodes agree on an authoritative coordinator or leader for a term/epoch.

**Concrete example.** A consensus protocol elects a leader to sequence replicated-log entries.

**Design trade-off / common mistake.** Without fencing or terms, an old leader may keep acting.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Split-Brain

**Concept.** Two nodes or partitions both believe they are authoritative.

**Concrete example.** A lease expires but the old leader is paused and later resumes writing.

**Design trade-off / common mistake.** Use fencing tokens and quorum coordination, not just heartbeats.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Retries & Backoff

**Concept.** Retry transient failures with bounded attempts, exponential delays, and randomized jitter.

**Concrete example.** Retry a timed-out idempotent GET with capped full jitter.

**Design trade-off / common mistake.** Retrying non-idempotent operations can duplicate side effects.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Circuit Breakers

**Concept.** A caller temporarily stops requests to an unhealthy dependency, then probes recovery.

**Concrete example.** Open after sustained failures, half-open for limited test traffic.

**Design trade-off / common mistake.** A breaker is not a substitute for capacity control or timeouts.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Bulkheads

**Concept.** Partition resources so one failing workload cannot consume every thread or connection.

**Concrete example.** Separate thread pools for recommendation and checkout calls.

**Design trade-off / common mistake.** Overly rigid partitions can strand idle capacity.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Distributed Locking

**Concept.** Coordinate exclusive access across processes, commonly using leases and fencing tokens.

**Concrete example.** An inventory worker obtains a lock token before processing a SKU.

**Design trade-off / common mistake.** A lock that expires while work continues can allow concurrent actors.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Fencing Tokens

**Concept.** Monotonically increasing tokens let a resource reject operations from stale lock holders.

**Concrete example.** Storage accepts token 42 but rejects token 41.

**Design trade-off / common mistake.** Only works if the protected resource checks the token.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Idempotency

**Concept.** Repeating an operation has the same intended effect as applying it once.

**Concrete example.** Use an idempotency key for payment creation and store its final result.

**Design trade-off / common mistake.** Same request ID with different payload must be rejected or handled explicitly.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Overload Handling

**Concept.** Protect service capacity with admission control, shedding, bounded queues and backpressure.

**Concrete example.** Return 429/503 with a retry hint when capacity is exhausted.

**Design trade-off / common mistake.** Unbounded queues convert overload into high latency and memory exhaustion.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Rate Limiting

**Concept.** Enforce a request budget per principal or service using token bucket, leaky bucket or sliding window.

**Concrete example.** A token bucket allows bursts up to capacity while enforcing a refill rate.

**Design trade-off / common mistake.** Per-instance limits are not a global limit without coordination.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Backpressure

**Concept.** Consumers signal or enforce a slower producer rate when they cannot keep up.

**Concrete example.** A bounded queue blocks or rejects producers once full.

**Design trade-off / common mistake.** Dropping work silently is not backpressure.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Saga Pattern

<!-- animation:saga -->

**Concept.** A saga coordinates a multi-service business transaction as a sequence of local transactions with compensating actions rather than one global ACID transaction.

**Concrete example.** Reserve inventory, charge payment, then arrange shipment. If shipment fails, issue a refund and release inventory through compensating steps.

**Design trade-off / common mistake.** Compensation is not always a perfect rollback, and steps can fail or be repeated. Persist saga state, correlate events, make handlers idempotent, and define manual recovery for irrecoverable cases.

**Interview check.** Compare orchestration (central coordinator) with choreography (services react to events); discuss duplicate events, timeout uncertainty and business invariants.

## Consensus Basics

<!-- animation:raft -->

**Concept.** Replicas agree on a sequence of decisions despite failures, under protocol assumptions.

**Concrete example.** Raft commits log entries after a majority acknowledges them.

**Design trade-off / common mistake.** Consensus does not eliminate network partitions or guarantee availability during them.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Further reading and attribution

- [aws.amazon.com reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- [raft.github.io reference](https://raft.github.io/raft.pdf)
- [www.cs.princeton.edu reference](https://www.cs.princeton.edu/courses/archive/fall16/cos418/docs/PaxosMadeSimple.pdf)

**Image attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual, not an exact implementation specification.

**Scope:** Examples are educational, not production configuration defaults.
