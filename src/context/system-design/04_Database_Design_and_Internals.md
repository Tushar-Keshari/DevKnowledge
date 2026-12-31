---
slug: database-design-and-internals
title: Database Design and Internals
category: System Design
description: Explore database schemas, indexing, transactions, storage engines, replication, and partitioning.
updated: Updated Oct 19, 2026 · 12 min read
published: 2026-10-19
author: Tushar Keshari
order: 17
---

# Database Design and Internals

> Practical system-design notes with examples, failure modes, diagrams, and further reading. Each topic below is independently summarized, not copied from an article.

![Database Design and Internals overview](images/database.png)

**Animation:** [Open the animated database design and internals walkthrough](animations/database.html). Animations are separate HTML because GitHub Markdown does not execute scripts.

## Data Modeling

**Concept.** Translate access patterns and invariants into entities, relationships and constraints.

**Concrete example.** Orders and order_items with foreign keys and monetary amounts.

**Design trade-off / common mistake.** Model for correctness before premature denormalization.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Schema Design

**Concept.** Define types, keys, nullability, checks, constraints and migration strategy.

**Concrete example.** Use integer minor currency units or DECIMAL, not binary float, for money.

**Design trade-off / common mistake.** Missing constraints allow invalid data even with application validation.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Normalization

**Concept.** Reduce redundant data and update anomalies through well-defined relations.

**Concrete example.** Separate customer details from repeated order rows.

**Design trade-off / common mistake.** Joins have cost; denormalization can be justified for reads.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Access Patterns

**Concept.** Start from the queries and mutations the application must perform.

**Concrete example.** Find orders by customerId ordered by createdAt.

**Design trade-off / common mistake.** An index on an unused column adds write overhead.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## SQL Internals

**Concept.** Planner chooses scans, joins and access methods using statistics and costs.

**Concrete example.** Use EXPLAIN ANALYZE to compare planned vs actual rows.

**Design trade-off / common mistake.** SQL is declarative; textual query order is not execution order.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## WAL

**Concept.** Write-ahead logging records changes before affected pages are durably flushed, supporting recovery.

**Concrete example.** A commit is recorded in the log before data-page flush.

**Design trade-off / common mistake.** WAL durability depends on database settings and storage guarantees.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## MVCC

<!-- animation:mvcc -->

**Concept.** Multi-version concurrency control allows transactions to read appropriate row versions under isolation rules.

**Concrete example.** A long-running reader sees an older committed snapshot.

**Design trade-off / common mistake.** Old versions require vacuum/garbage collection.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Query Execution

**Concept.** The engine parses, plans and executes operators such as scans, filters, joins and sorts.

**Concrete example.** EXPLAIN shows a nested-loop join vs hash join.

**Design trade-off / common mistake.** An index is not always faster than a sequential scan.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## B-tree Indexes

**Concept.** Balanced ordered indexes support equality and range lookups efficiently.

**Concrete example.** CREATE INDEX ON orders(customer_id, created_at);

**Design trade-off / common mistake.** Column order and selectivity affect usefulness.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Composite Indexes

**Concept.** Indexes spanning multiple columns help predicates that match leading keys and sorting.

**Concrete example.** (customer_id, created_at) helps customer-specific recent orders.

**Design trade-off / common mistake.** Index-only behavior depends on selected columns and visibility.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Covering Indexes

**Concept.** Store extra referenced columns in an index to avoid some table reads.

**Concrete example.** PostgreSQL INCLUDE(status) for a frequent query.

**Design trade-off / common mistake.** Index-only scans still depend on visibility information.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## ACID Transactions

**Concept.** Atomicity, consistency, isolation and durability describe transaction guarantees.

**Concrete example.** Transfer money using a single transaction updating both accounts.

**Design trade-off / common mistake.** ACID does not mean distributed transactions are free.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Isolation Levels

**Concept.** Define concurrent anomalies allowed; implementations differ by database.

**Concrete example.** READ COMMITTED can see different committed data across statements.

**Design trade-off / common mistake.** PostgreSQL READ UNCOMMITTED behaves as READ COMMITTED.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Deadlocks

**Concept.** Transactions wait cyclically for locks, so the database must abort a participant.

**Concrete example.** T1 locks A then B while T2 locks B then A.

**Design trade-off / common mistake.** Use consistent lock order and retry aborted transactions.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## SQL vs NoSQL

**Concept.** Relational and non-relational databases offer different models and tradeoffs.

**Concrete example.** Use relational constraints for payments; key-value access for sessions.

**Design trade-off / common mistake.** NoSQL does not automatically mean faster or more scalable.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Replication

**Concept.** Copy data to replicas for durability, availability and read scaling.

**Concrete example.** Primary sends changes to read replicas.

**Design trade-off / common mistake.** Asynchronous replicas can lag and lose recent acknowledged writes in some failure modes.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Partitioning

**Concept.** Split one logical table into smaller physical pieces by key or range.

**Concrete example.** Partition logs by month to manage retention.

**Design trade-off / common mistake.** Partition pruning depends on query predicates.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Sharding

**Concept.** Distribute data across separate database instances or clusters.

**Concrete example.** Hash tenantId to select a shard.

**Design trade-off / common mistake.** Cross-shard joins and transactions become harder.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

**Think through:** (1) the normal flow, (2) a timeout or duplicate, (3) the recovery path, and (4) a monitoring signal that would reveal failure.

## Hot Partitions

**Concept.** Skewed traffic overloads one shard or partition despite spare capacity elsewhere.

**Concrete example.** Celebrity user key receives most requests.

**Design trade-off / common mistake.** Choose keys with adequate cardinality and avoid monotonically hot writes.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Connection Pools

**Concept.** Reuse bounded database connections instead of opening one per request.

**Concrete example.** Limit Spring Boot HikariCP pool per instance based on DB capacity.

**Design trade-off / common mistake.** Total pool sizes across replicas can exhaust the DB.

**Interview check.** What happens if a dependency fails midway through this operation? How would you measure correctness and performance?

## Further reading and attribution

- [www.postgresql.org reference](https://www.postgresql.org/docs/current/transaction-iso.html)
- [www.postgresql.org reference](https://www.postgresql.org/docs/current/indexes.html)
- [www.postgresql.org reference](https://www.postgresql.org/docs/current/mvcc.html)
- [www.w3schools.com reference](https://www.w3schools.com/sql/)

**Image attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual, not an exact implementation specification.

**Scope:** Examples are educational, not production configuration defaults.
