---
slug: reliability-and-availability
title: Reliability and Availability
category: System Design
description: Understand reliability engineering, redundancy, failover, incident response, and capacity planning.
updated: Updated Dec 8, 2026 · 12 min read
published: 2026-12-08
author: Tushar Keshari
order: 12
---

# Reliability and Availability

> Advanced system design learning guide based on the supplied handwritten topic list. Explanations are original educational summaries, not copied articles.

![Reliability and Availability conceptual overview](images/reliability.png)

[**Animated walkthrough**](animations/reliability.html) (open locally in a browser; GitHub Markdown cannot execute the animation).

## Reliability Engineering

### What it means
Design systems to meet measurable user-facing behavior under failures.

### Example in a real system
Track checkout success rate rather than only host uptime.

### Trade-offs and failure modes
Reliability is not equivalent to raw infrastructure availability.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## SLO & SLI

### What it means
An SLI is a measured indicator

### Example in a real system
 an SLO is its target.

### Trade-offs and failure modes
Target 99.9% successful checkout requests over 30 days.;Choose indicators tied to user experience.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Error Budgets

### What it means
The allowed unreliability implied by an SLO guides release risk.

### Example in a real system
A 99.9% success SLO permits 0.1% failed eligible events.

### Trade-offs and failure modes
Budget policy must define the measurement window and exclusions.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## High Availability

### What it means
Reduce downtime using redundancy, failover and fault isolation.

### Example in a real system
Run API replicas in multiple availability zones.

### Trade-offs and failure modes
HA does not automatically protect against data corruption.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Redundancy

### What it means
Add independent components to survive failures.

### Example in a real system
Replicate stateless workers and storage.

### Trade-offs and failure modes
Correlated failures can defeat identical redundant copies.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Failover

### What it means
Move service from unhealthy to healthy capacity.

### Example in a real system
Route traffic away from a failed zone.

### Trade-offs and failure modes
Verify data freshness and avoid oscillating traffic.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Disaster Recovery

### What it means
Restore service after region loss, corruption or destructive events.

### Example in a real system
Recover database from an immutable backup in another region.

### Trade-offs and failure modes
Backups without restore drills are unproven.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## RPO & RTO

### What it means
RPO bounds acceptable lost data

### Example in a real system
 RTO bounds acceptable recovery time.

### Trade-offs and failure modes
Choose targets based on business impact analysis.;Do not promise zero without a design that can deliver it.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Backups

### What it means
Create recoverable copies with retention and access protection.

### Example in a real system
Encrypted snapshots plus tested point-in-time restore.

### Trade-offs and failure modes
Replication is not a replacement for backups.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Multi-AZ Design

### What it means
Place independent replicas across failure domains in a region.

### Example in a real system
App replicas in two zones with resilient database deployment.

### Trade-offs and failure modes
Shared dependencies can still be single points of failure.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Chaos Testing

### What it means
Inject controlled faults to validate assumptions and recovery.

### Example in a real system
Kill one replica while monitoring user-facing error rate.

### Trade-offs and failure modes
Set abort conditions and avoid uncontrolled production experiments.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Capacity Planning

### What it means
Estimate future peak demand and reserve failure headroom.

### Example in a real system
Provision enough capacity for one-zone failure.

### Trade-offs and failure modes
Average traffic understates spikes.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Resilience Testing

### What it means
Exercise retries, timeouts, degradation and recovery under load.

### Example in a real system
Delay a payment dependency and inspect checkout behavior.

### Trade-offs and failure modes
Test the full recovery path, not only initial failure.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Graceful Degradation

### What it means
Keep essential features functioning when optional components fail.

### Example in a real system
Show checkout without recommendations if ranking is down.

### Trade-offs and failure modes
Never silently weaken security or payment correctness.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Health Checks

### What it means
Distinguish startup, liveness and readiness checks.

### Example in a real system
Readiness fails when a pod cannot accept requests.

### Trade-offs and failure modes
Liveness should not restart pods for every transient dependency failure.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Auto-Scaling

### What it means
Adjust capacity based on observed demand or resource usage.

### Example in a real system
HPA adds replicas as CPU load rises.

### Trade-offs and failure modes
Scaling cannot instantly solve DB bottlenecks.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Incident Response

### What it means
Detect, assess, mitigate, communicate and document production incidents.

### Example in a real system
Roll back a faulty release and preserve timeline.

### Trade-offs and failure modes
Have a clear incident commander and escalation path.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Postmortems

### What it means
Analyze contributing factors and prevention without blame.

### Example in a real system
Document detection gap and corrective action owner.

### Trade-offs and failure modes
Avoid stopping at human error as root cause.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Load Testing

### What it means
Measure behavior under expected and peak workloads.

### Example in a real system
Replay representative request mixes before a launch.

### Trade-offs and failure modes
Synthetic loads may miss data skew and cache misses.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Throttling

### What it means
Intentionally limit requests or work to protect capacity.

### Example in a real system
Return 429 to excess clients and 503 during overload.

### Trade-offs and failure modes
Communicate retry hints and enforce fairness.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Further reading

- [https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html)
- [https://kubernetes.io/docs/concepts/workloads/pods/probes/](https://kubernetes.io/docs/concepts/workloads/pods/probes/)
- [https://opentelemetry.io/docs/concepts/observability-primer/](https://opentelemetry.io/docs/concepts/observability-primer/)

**Visual attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual; rely on the written explanation and primary documentation for exact behavior.
