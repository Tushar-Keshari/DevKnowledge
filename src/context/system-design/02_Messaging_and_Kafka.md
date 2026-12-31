---
slug: messaging-and-kafka
title: Messaging and Kafka
category: System Design
description: Learn messaging fundamentals, Kafka architecture, delivery guarantees, and event-driven patterns.
updated: Updated Aug 30, 2026 · 12 min read
published: 2026-08-30
author: Tushar Keshari
order: 19
---

# Messaging and Kafka

> Practical system-design notes with examples, failure modes, diagrams, and further reading. Each topic below is independently summarized, not copied from an article.

![Messaging and Kafka overview](images/kafka.png)

**Animation:** [Open the animated messaging and kafka walkthrough](animations/kafka.html). Animations are separate HTML because GitHub Markdown does not execute scripts.

## Messaging Fundamentals

**Concept.** A producer publishes messages and a consumer processes them asynchronously; brokers decouple their lifecycles.

**Concrete example.** Order service emits OrderPlaced, email service reacts later.

**Design trade-off / common mistake.** Delivery is not the same as successful business processing.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Kafka Architecture

**Concept.** Kafka stores records in partitioned append-only logs managed by brokers, with leaders and replicas.

**Concrete example.** A topic named orders has multiple partitions distributed across brokers.

**Design trade-off / common mistake.** Ordering is per partition, not globally across the topic.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Partitions

**Concept.** A topic is divided into ordered logs for throughput and parallelism.

**Concrete example.** Hash orderId to a partition so events for the same order remain ordered.

**Design trade-off / common mistake.** Changing partition counts can change key-to-partition mapping.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Consumer Groups

**Concept.** Consumers sharing a group ID split partition assignments; independent groups each consume the topic.

**Concrete example.** Billing and analytics use different groups to read the same order events.

**Design trade-off / common mistake.** Adding consumers beyond partitions may not increase parallelism.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Offsets

**Concept.** An offset identifies a record's position within a partition; a committed consumer offset marks progress.

**Concrete example.** Commit after durable processing to avoid acknowledging unfinished work.

**Design trade-off / common mistake.** Committing before processing risks message loss on failure.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Delivery Guarantees

**Concept.** At-most-once may lose events; at-least-once may duplicate; exactly-once requires carefully scoped transactions and sinks.

**Concrete example.** A Kafka transaction can atomically write output records and consumed offsets for Kafka-to-Kafka processing.

**Design trade-off / common mistake.** Exactly-once in Kafka does not automatically make external emails/payments exactly-once.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Exactly Once

**Concept.** Achieve one effective business outcome using transactional boundaries, idempotent consumers and deduplication.

**Concrete example.** Unique eventId in the database prevents duplicate ledger insertion.

**Design trade-off / common mistake.** Network retries can still repeat the handler invocation.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Ordering

**Concept.** Kafka preserves append order within each partition; event-time order across producers is harder.

**Concrete example.** Use customerId as key when all customer events need relative ordering.

**Design trade-off / common mistake.** Parallel workers can reorder processing unless constrained.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Outbox Pattern

**Concept.** Write business state and an outbox event in one database transaction, then publish asynchronously.

**Concrete example.** Order row and OrderPlaced outbox row commit together.

**Design trade-off / common mistake.** The publisher may resend, so consumers still need deduplication.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Queue Processing

**Concept.** Worker polls, handles, acknowledges and retries messages with visibility or offset control.

**Concrete example.** Move poison messages to a dead-letter topic after bounded attempts.

**Design trade-off / common mistake.** A dead-letter queue is a recovery workflow, not a garbage bin.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Dead Letter Queue

**Concept.** Store messages that cannot be processed safely for inspection and replay.

**Concrete example.** Malformed event is quarantined with error metadata.

**Design trade-off / common mistake.** Avoid exposing sensitive payloads in error logs.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Stream Processing

**Concept.** Continuous operations on event streams: map, filter, joins, aggregations and windows.

**Concrete example.** Count purchases per five-minute event-time window.

**Design trade-off / common mistake.** Late arrivals and watermark policy affect completeness.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Kafka Streams

**Concept.** A Java library for stateful and stateless processing over Kafka topics.

**Concrete example.** Aggregate order totals into a local state store backed by changelog topics.

**Design trade-off / common mistake.** Stateful apps require careful partitioning and restoration.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Fanout

**Concept.** Deliver the same event to multiple independent consumers or subscriptions.

**Concrete example.** Inventory, search and notifications each receive OrderPlaced.

**Design trade-off / common mistake.** Fanout increases downstream load and failure surfaces.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Pub/Sub

**Concept.** Publishers address topics rather than individual subscribers.

**Concrete example.** A product update event feeds search indexing and recommendations.

**Design trade-off / common mistake.** Subscriptions have different replay/retention behavior across systems.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Event Sourcing

**Concept.** Persist state changes as an event log and rebuild projections by replay.

**Concrete example.** AccountOpened, MoneyDeposited and MoneyWithdrawn reconstruct balance.

**Design trade-off / common mistake.** Event schemas and corrections become long-lived contracts.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Schema Registry

**Concept.** Manage event schemas, versions and compatibility policies centrally.

**Concrete example.** Add an optional field with a default in a compatible schema evolution.

**Design trade-off / common mistake.** Compatibility rules depend on format and configured mode.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Backpressure

**Concept.** Control lag by scaling consumers, batching, throttling producers or shedding nonessential work.

**Concrete example.** Pause partitions while a dependent database recovers.

**Design trade-off / common mistake.** More consumers cannot exceed partition parallelism in one group.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Lag Monitoring

**Concept.** Track the difference between latest partition offsets and consumer progress plus processing time.

**Concrete example.** Alert on sustained growing lag and oldest-event age.

**Design trade-off / common mistake.** Offset lag alone does not measure end-to-end latency.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Event-Driven Architecture

**Concept.** Services react to events, reducing synchronous coupling while increasing eventual consistency.

**Concrete example.** OrderPlaced triggers shipping workflow.

**Design trade-off / common mistake.** Plan for duplicate, missing, out-of-order and delayed events.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Further reading and attribution

- [docs.confluent.io reference](https://docs.confluent.io/kafka/design/consumer-design.html)
- [docs.confluent.io reference](https://docs.confluent.io/kafka/design/delivery-semantics.html)
- [developer.confluent.io reference](https://developer.confluent.io/courses/architecture/consumer-group-protocol/)
- [kafka.apache.org reference](https://kafka.apache.org/documentation/)

**Image attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual, not an exact implementation specification.

**Scope:** Examples are educational, not production configuration defaults.
