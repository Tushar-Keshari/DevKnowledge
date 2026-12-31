---
slug: core-components
title: Core Components
category: System Design
description: Review APIs, caching, storage, search, notifications, authentication, observability, and rate limiting.
updated: Updated Nov 13, 2026 · 12 min read
published: 2026-11-13
author: Tushar Keshari
order: 16
---

# Core Components

> Advanced system design learning guide based on the supplied handwritten topic list. Explanations are original educational summaries, not copied articles.

![Core Components conceptual overview](images/core.png)

[**Animated walkthrough**](animations/core.html) (open locally in a browser; GitHub Markdown cannot execute the animation).

## API Design

### What it means
Define resource/operation contracts, errors, pagination and versioning.

### Example in a real system
An order API exposes POST /orders and GET /orders/{id}.

### Trade-offs and failure modes
Define idempotency and ownership checks before rollout.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## REST

### What it means
Represent resources with URIs, HTTP methods, status codes and cache semantics.

### Example in a real system
GET /products/42 retrieves a product representation.

### Trade-offs and failure modes
REST is an architectural style, not synonymous with JSON over HTTP.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## gRPC

### What it means
Contract-first remote calls with Protocol Buffers and unary or streaming RPCs.

### Example in a real system
Inventory service offers ReserveStock RPC to an internal caller.

### Trade-offs and failure modes
Set deadlines, handle versioning and do not assume network calls are local calls.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## API Gateway

### What it means
Central ingress for routing, authentication integration, throttling and aggregation.

### Example in a real system
Route /orders to order-service and /catalog to catalog-service.

### Trade-offs and failure modes
Avoid placing all business logic in the gateway.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Caching Systems

### What it means
Store reusable results near callers to reduce repeated work.

### Example in a real system
Redis caches product metadata while the DB remains authoritative.

### Trade-offs and failure modes
Plan invalidation, TTL, stampede control and privacy.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Redis

### What it means
In-memory data structure server used for caching, counters, queues and more.

### Example in a real system
Use SET with expiration for an ephemeral session lookup.

### Trade-offs and failure modes
Memory pressure, eviction policy and persistence mode matter.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Object Storage

### What it means
Store blobs addressed by keys, usually separate from transactional metadata.

### Example in a real system
Upload profile images to object storage and keep URLs/keys in SQL.

### Trade-offs and failure modes
Do not treat object storage as a low-latency relational database.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## File Processing

### What it means
Accept uploads, validate, scan and process asynchronously.

### Example in a real system
Upload -> object storage -> event -> thumbnail worker.

### Trade-offs and failure modes
Use size limits, safe file types and retryable jobs.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Search Systems

### What it means
Index documents for text retrieval, filtering and ranking.

### Example in a real system
Product search matches names, categories and price ranges.

### Trade-offs and failure modes
Search index is often eventually consistent with the source DB.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Elasticsearch

### What it means
Distributed search engine built on inverted indexes and shards.

### Example in a real system
Index product documents and query terms with filters.

### Trade-offs and failure modes
Plan mapping, refresh latency, shards and index lifecycle.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Notification System

### What it means
Deliver user-facing events via email, push or SMS with preferences.

### Example in a real system
Order shipped triggers an outbox event and notification worker.

### Trade-offs and failure modes
Use deduplication and provider retry budgets.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## WebSockets

### What it means
Maintain bidirectional communication for real-time client/server messages.

### Example in a real system
Live chat updates arrive over an authenticated WebSocket.

### Trade-offs and failure modes
Reconnect, heartbeat, backpressure and horizontal fanout need design.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Authentication

### What it means
Verify the identity of a caller.

### Example in a real system
Validate an OIDC login token before accepting a session.

### Trade-offs and failure modes
Identity proof is not permission to access every resource.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## OAuth & JWT

### What it means
OAuth 2.0 delegates authorization, while JWT is one possible signed token format.

### Example in a real system
API validates issuer, audience, expiry and signature of a JWT access token.

### Trade-offs and failure modes
OAuth and JWT are not interchangeable concepts.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Observability

### What it means
Use metrics, traces and logs to understand production behavior.

### Example in a real system
Trace a checkout request across gateway, order and payment services.

### Trade-offs and failure modes
High-cardinality labels and sensitive log data can be costly.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Metrics

### What it means
Aggregate measurements of traffic, errors, latency and saturation.

### Example in a real system
Monitor p99 latency and error rate per endpoint.

### Trade-offs and failure modes
Do not rely on CPU alone as a health signal.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Logging

### What it means
Record structured events with timestamps and correlation IDs.

### Example in a real system
Log orderId and traceId for failed order processing.

### Trade-offs and failure modes
Never log passwords, secrets or full payment details.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Distributed Tracing

### What it means
Track spans belonging to a request across services.

### Example in a real system
A checkout trace shows which dependency caused delay.

### Trade-offs and failure modes
Propagate trace context consistently.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Rate Limiter

### What it means
Enforce per-client or per-tenant traffic budgets.

### Example in a real system
Token bucket allows controlled bursts of API calls.

### Trade-offs and failure modes
Coordinate limits across instances when a global quota is needed.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## URL Shortener

### What it means
Map short identifiers to long URLs and redirect efficiently.

### Example in a real system
Generate a collision-resistant slug and store target URL.

### Trade-offs and failure modes
Protect against abusive destinations, enumeration and redirect loops.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Further reading

- [https://grpc.io/docs/what-is-grpc/introduction/](https://grpc.io/docs/what-is-grpc/introduction/)
- [https://developer.mozilla.org/docs/Web/API/WebSockets_API](https://developer.mozilla.org/docs/Web/API/WebSockets_API)
- [https://opentelemetry.io/docs/concepts/signals/](https://opentelemetry.io/docs/concepts/signals/)
- [https://www.w3schools.com/sql/](https://www.w3schools.com/sql/)

**Visual attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual; rely on the written explanation and primary documentation for exact behavior.
