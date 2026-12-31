---
slug: infrastructure-and-cloud
title: Infrastructure and Cloud
category: System Design
description: Learn infrastructure, cloud, containers, orchestration, networking, and deployment concepts.
updated: Updated Nov 28, 2026 · 12 min read
published: 2026-11-28
author: Tushar Keshari
order: 14
---

# Infrastructure and Cloud

> Advanced system design learning guide based on the supplied handwritten topic list. Explanations are original educational summaries, not copied articles.

![Infrastructure and Cloud conceptual overview](images/infra.png)

[**Animated walkthrough**](animations/infra.html) (open locally in a browser; GitHub Markdown cannot execute the animation).

## Compute & Infra

### What it means
Select compute, networking and storage based on workload requirements.

### Example in a real system
Run stateless API replicas separately from durable databases.

### Trade-offs and failure modes
Capacity planning includes peak load and failure headroom.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Containers

### What it means
Package an application with runtime dependencies in isolated processes.

### Example in a real system
Ship a Spring Boot application in a container image.

### Trade-offs and failure modes
Containers share the host kernel and are not full VMs.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Kubernetes

### What it means
Declaratively schedule and manage containerized workloads.

### Example in a real system
Deployment manages replicas, Service exposes stable routing.

### Trade-offs and failure modes
Understand readiness, resource requests and control-plane dependencies.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Deployment Strategies

### What it means
Choose rollout policy balancing speed, risk and rollback.

### Example in a real system
Rolling update replaces a subset of pods at a time.

### Trade-offs and failure modes
Backward-compatible database migrations are essential.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Blue-Green Deployment

### What it means
Maintain old and new environments then switch traffic.

### Example in a real system
Route production to green after smoke tests.

### Trade-offs and failure modes
Database schema and state changes may make rollback hard.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Canary Release

### What it means
Send a small share of traffic to a new version and compare metrics.

### Example in a real system
Route 5% of traffic to a candidate release.

### Trade-offs and failure modes
Small samples and uneven user cohorts can mislead.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## CI/CD

### What it means
Automate build, test, security checks and deployment promotion.

### Example in a real system
Commit triggers unit tests, image scan and staging deployment.

### Trade-offs and failure modes
Protect secrets and artifact provenance.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Release Engineering

### What it means
Version, sign, promote and roll back immutable artifacts.

### Example in a real system
Deploy the same tested container digest across environments.

### Trade-offs and failure modes
Avoid rebuilding different binaries for production.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Observability

### What it means
Correlate metrics, logs and traces to diagnose production issues.

### Example in a real system
A dashboard links error spikes to a recent deployment.

### Trade-offs and failure modes
Alert on user impact rather than every noisy metric.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Incident Management

### What it means
Coordinate detection, triage, mitigation, communication and learning.

### Example in a real system
Incident commander delegates rollback and customer updates.

### Trade-offs and failure modes
Prioritize restoration over assigning blame.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Performance Engineering

### What it means
Profile hotspots and benchmark representative workloads.

### Example in a real system
Use flame graphs to find CPU hotspots in serialization.

### Trade-offs and failure modes
Microbenchmarks can miss real DB and network bottlenecks.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Profiling

### What it means
Measure where CPU, memory, allocation and I/O time is spent.

### Example in a real system
Profile a slow Java endpoint under representative load.

### Trade-offs and failure modes
Instrumentation overhead and sampling affect results.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Cloud Architecture

### What it means
Design with managed services, regions, networks and shared responsibility.

### Example in a real system
Place app replicas across availability zones.

### Trade-offs and failure modes
Do not assume one zone equals disaster recovery.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Cost Optimization

### What it means
Track compute, storage, transfer and managed-service costs against usage.

### Example in a real system
Right-size idle workers and expire obsolete objects.

### Trade-offs and failure modes
Cost cuts must respect reliability and security objectives.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Production Operations

### What it means
Run services with deploy, backup, access, monitoring and runbooks.

### Example in a real system
On-call can roll back a failed release using a tested procedure.

### Trade-offs and failure modes
Operational toil grows without automation.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## On-Call

### What it means
Assign responsibility for responding to actionable alerts.

### Example in a real system
Primary on-call handles paging with escalation path.

### Trade-offs and failure modes
Excessive alerts cause fatigue and missed incidents.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Runbooks

### What it means
Document concrete detection, diagnosis, mitigation and verification steps.

### Example in a real system
A DB saturation runbook checks pool, queries and replicas.

### Trade-offs and failure modes
Keep runbooks tested and current.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Infrastructure as Code

### What it means
Declare cloud resources in versioned and reviewable configuration.

### Example in a real system
Terraform provisions networking and compute with approvals.

### Trade-offs and failure modes
Protect state files and prevent configuration drift.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Service Discovery

### What it means
Resolve service identity to current healthy endpoints.

### Example in a real system
Kubernetes DNS resolves an internal Service name.

### Trade-offs and failure modes
Discovery is not the same as readiness or load balancing.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Config Management

### What it means
Distribute versioned nonsecret configuration safely.

### Example in a real system
Feature flag toggles a background processor without redeploy.

### Trade-offs and failure modes
Keep secrets out of plain configuration and logs.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Further reading

- [https://kubernetes.io/docs/concepts/workloads/controllers/deployment/](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- [https://kubernetes.io/docs/concepts/workloads/pods/probes/](https://kubernetes.io/docs/concepts/workloads/pods/probes/)
- [https://kubernetes.io/docs/concepts/workloads/autoscaling/](https://kubernetes.io/docs/concepts/workloads/autoscaling/)
- [https://opentelemetry.io/docs/concepts/signals/](https://opentelemetry.io/docs/concepts/signals/)

**Visual attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual; rely on the written explanation and primary documentation for exact behavior.
