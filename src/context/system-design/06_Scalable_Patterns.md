---
slug: scalable-patterns
title: Scalable Patterns
category: System Design
description: Study proven patterns for load balancing, sharding, replication, queues, and data distribution.
updated: Updated Nov 18, 2026 · 12 min read
published: 2026-11-18
author: Tushar Keshari
order: 15
---

# Scalable Patterns

> Advanced system design learning guide based on the supplied handwritten topic list. Explanations are original educational summaries, not copied articles.

![Scalable Patterns conceptual overview](images/patterns.png)

[**Animated walkthrough**](animations/patterns.html) (open locally in a browser; GitHub Markdown cannot execute the animation).

## Service Decomposition

### What it means
Split services around business capabilities and bounded contexts.

### Example in a real system
Order, billing and fulfillment own distinct data and operations.

### Trade-offs and failure modes
Splitting too early creates chatty synchronous dependencies.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Domain-Driven Design

### What it means
Model domain language, entities, aggregates and bounded contexts.

### Example in a real system
Order aggregate enforces its own item and status invariants.

### Trade-offs and failure modes
A bounded context is not automatically a deployable microservice.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Microservice Patterns

### What it means
Use service-owned data, resilience, discovery and asynchronous communication.

### Example in a real system
An order service emits an event after committing an order.

### Trade-offs and failure modes
Distributed operations introduce latency and consistency complexity.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Backend for Frontend

### What it means
Provide client-specific backend aggregation for web and mobile.

### Example in a real system
Mobile BFF returns compact product details while web BFF includes more.

### Trade-offs and failure modes
Avoid duplicating core business rules across BFFs.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Fanout & Aggregation

### What it means
Call multiple independent sources then combine results under a deadline.

### Example in a real system
Home feed combines recommendations, orders and alerts.

### Trade-offs and failure modes
One slow dependency can dominate tail latency without timeouts.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Workload Shaping

### What it means
Smooth, batch, prioritize or shed incoming work to match capacity.

### Example in a real system
Queue nonurgent image processing while checkout remains responsive.

### Trade-offs and failure modes
Unbounded queues hide overload instead of solving it.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Scheduling

### What it means
Execute periodic or delayed jobs with durable coordination.

### Example in a real system
Nightly cleanup and retry jobs run with lease ownership.

### Trade-offs and failure modes
Duplicate job execution is possible after failover.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Workflow Orchestration

### What it means
A coordinator drives a multi-step process and records its state.

### Example in a real system
Order workflow reserves stock, charges payment, schedules shipping.

### Trade-offs and failure modes
Every step needs retry, timeout and compensation rules.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Data Pipelines

### What it means
Move and transform data between operational and analytical systems.

### Example in a real system
CDC from orders DB feeds a warehouse.

### Trade-offs and failure modes
Schema evolution, replays and lag must be observable.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Materialized Views

### What it means
Precompute a query result for faster reads.

### Example in a real system
Daily revenue totals updated from order events.

### Trade-offs and failure modes
Views may lag behind writes and need rebuild strategies.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## CQRS

<!-- animation:cqrs -->

### What it means
Separate command/write responsibilities from query/read representations.

### Example in a real system
Order commands update SQL while search reads a projection.

### Trade-offs and failure modes
CQRS need not mean two physical databases.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Multi-Tenant Architecture

### What it means
Serve multiple customers while isolating data, compute and quotas.

### Example in a real system
Tenant ID scopes every data access and cache key.

### Trade-offs and failure modes
A shared DB must enforce isolation in every query path.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Strangler Pattern

### What it means
Incrementally route functionality from a legacy system to a replacement.

### Example in a real system
Move catalog endpoints behind a facade while checkout stays legacy.

### Trade-offs and failure modes
Avoid indefinite dual ownership of data.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Anti-Corruption Layer

### What it means
Translate between incompatible domain models without leaking legacy semantics.

### Example in a real system
Adapter maps legacy customer codes to a modern customer domain.

### Trade-offs and failure modes
Do not merely forward legacy DTOs into the new domain.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Sidecar Pattern

### What it means
Run a helper alongside an application for cross-cutting concerns.

### Example in a real system
A proxy sidecar handles telemetry and service-to-service traffic.

### Trade-offs and failure modes
Sidecars consume resources and can add latency.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Service Mesh

### What it means
Manage service-to-service traffic policy and observability via a data plane.

### Example in a real system
Apply mTLS and traffic splitting to internal calls.

### Trade-offs and failure modes
A mesh does not automatically secure application authorization.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Choreography vs Orchestration

### What it means
Choreography reacts to events while orchestration coordinates explicit steps.

### Example in a real system
OrderPlaced triggers independent inventory and billing consumers.

### Trade-offs and failure modes
Complex event chains can be hard to trace and compensate.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## API Composition

### What it means
Aggregate responses from multiple services into a client-facing view.

### Example in a real system
Product detail API combines catalog, stock and review summaries.

### Trade-offs and failure modes
Use partial responses or fallbacks for optional dependencies.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Database per Service

### What it means
Each service owns its persistence contract and schema.

### Example in a real system
Billing does not query order DB tables directly.

### Trade-offs and failure modes
Cross-service joins become API or projection problems.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Event-Driven Pattern

### What it means
Communicate state changes asynchronously through durable events.

### Example in a real system
PaymentCaptured event triggers receipt generation.

### Trade-offs and failure modes
Handle duplicates, ordering and eventual consistency.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Further reading

- [https://learn.microsoft.com/en-us/azure/architecture/microservices/design/patterns](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/patterns)
- [https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs)
- [https://learn.microsoft.com/en-us/azure/architecture/patterns/saga](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga)

**Visual attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual; rely on the written explanation and primary documentation for exact behavior.
