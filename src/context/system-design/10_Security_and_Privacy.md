---
slug: security-and-privacy
title: Security and Privacy
category: System Design
description: Explore application security, identity, secrets, threat modeling, privacy, and compliance.
updated: Updated Dec 14, 2026 · 12 min read
published: 2026-12-14
author: Tushar Keshari
order: 11
---

# Security and Privacy

> Advanced system design learning guide based on the supplied handwritten topic list. Explanations are original educational summaries, not copied articles.

![Security and Privacy conceptual overview](images/security.png)

[**Animated walkthrough**](animations/security.html) (open locally in a browser; GitHub Markdown cannot execute the animation).

## Security Fundamentals

### What it means
Protect confidentiality, integrity and availability using defense in depth.

### Example in a real system
Threat model a checkout API and enforce least privilege.

### Trade-offs and failure modes
Security must be designed throughout the lifecycle.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Authentication

### What it means
Verify a caller identity with credentials or federated protocols.

### Example in a real system
OIDC login establishes a user identity.

### Trade-offs and failure modes
Authentication is not authorization.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Authorization

### What it means
Check permissions for each resource and operation.

### Example in a real system
User can read only their own order unless explicitly delegated.

### Trade-offs and failure modes
Never rely solely on hidden UI controls.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## OAuth 2.0

### What it means
Framework for delegated authorization via access tokens and scopes.

### Example in a real system
A mobile app receives scoped access to an API.

### Trade-offs and failure modes
Use appropriate flows and validate redirect URIs.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## JWT

### What it means
A compact claims format that can be signed and optionally encrypted.

### Example in a real system
Validate JWT issuer, audience, algorithm and expiration.

### Trade-offs and failure modes
Do not trust decoded claims without verifying signature and policy.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## API Security

### What it means
Protect APIs against broken access control, injection and resource exhaustion.

### Example in a real system
Check object ownership on GET /orders/{id}.

### Trade-offs and failure modes
Per-object authorization is mandatory even with valid tokens.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Encryption in Transit

### What it means
Protect communications with TLS and certificate validation.

### Example in a real system
Use HTTPS between client and gateway and mTLS where appropriate.

### Trade-offs and failure modes
Encryption does not fix weak access control.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Encryption at Rest

### What it means
Encrypt stored data and manage keys with access policies.

### Example in a real system
Encrypt database volumes and backups.

### Trade-offs and failure modes
Protect keys separately and rotate as required.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Secrets Management

### What it means
Store credentials and keys in managed secret stores with rotation.

### Example in a real system
Fetch DB credentials at runtime using workload identity.

### Trade-offs and failure modes
Do not commit secrets to Git or print them in logs.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Data Privacy

### What it means
Minimize, classify, retain and delete personal data appropriately.

### Example in a real system
Store only needed profile fields and set deletion workflows.

### Trade-offs and failure modes
Backups and analytics copies may also contain personal data.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## GDPR

### What it means
EU data protection framework governing lawful processing and data-subject rights.

### Example in a real system
Document retention purpose and implement deletion workflows.

### Trade-offs and failure modes
Legal obligations depend on context and jurisdiction.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## PII Handling

### What it means
Identify and protect personally identifiable information throughout data flows.

### Example in a real system
Mask phone numbers in logs and restrict export access.

### Trade-offs and failure modes
Hashing is not always anonymization.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Tenant Isolation

### What it means
Prevent one tenant from accessing another tenant's data and resources.

### Example in a real system
Scope SQL queries and cache keys by authenticated tenant ID.

### Trade-offs and failure modes
Never trust tenant ID supplied by a caller without verification.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## RBAC

### What it means
Assign permissions to roles, then roles to subjects.

### Example in a real system
Support agent role can view tickets but not payment credentials.

### Trade-offs and failure modes
Roles can proliferate and still need object-level checks.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Audit Logs

### What it means
Record security-sensitive actions with actor, target and outcome.

### Example in a real system
Record administrative permission changes in tamper-resistant storage.

### Trade-offs and failure modes
Avoid storing secrets in audit events.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## OWASP Top 10

### What it means
Use published risk categories to prioritize common web/API security weaknesses.

### Example in a real system
Test object-level authorization and resource limits.

### Trade-offs and failure modes
A checklist is not a substitute for threat modeling.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Abuse Prevention

### What it means
Limit automated misuse and protect sensitive business workflows.

### Example in a real system
Throttle signup and verify suspicious traffic.

### Trade-offs and failure modes
Do not block legitimate users solely on naive IP rules.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## DDoS Protection

### What it means
Absorb or filter volumetric and application-layer malicious traffic.

### Example in a real system
Use edge protection and rate limits while preserving origin capacity.

### Trade-offs and failure modes
Application bottlenecks can remain even behind a CDN.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Input Validation

### What it means
Validate type, length, format and business constraints on untrusted input.

### Example in a real system
Reject invalid order quantities before database write.

### Trade-offs and failure modes
Use parameterized queries and output encoding as separate protections.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Compliance

### What it means
Meet applicable legal, contractual and industry control obligations.

### Example in a real system
Maintain access reviews and evidence of retention controls.

### Trade-offs and failure modes
Requirements vary by sector and region.

### Design checklist
- Define the correctness requirement and which component owns the state.
- Identify the timeout, duplicate, partial-failure, and recovery paths.
- Specify a metric or test that verifies the intended behavior.

## Further reading

- [https://api-security.owasp.org/editions/2023/en/0x11-t10/](https://api-security.owasp.org/editions/2023/en/0x11-t10/)
- [https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-multitenant/enforcing-tenant-isolation.html](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-multitenant/enforcing-tenant-isolation.html)
- [https://www.w3schools.com/cybersecurity/](https://www.w3schools.com/cybersecurity/)

**Visual attribution:** Visual in this file was generated with Microsoft Copilot. The illustration is conceptual; rely on the written explanation and primary documentation for exact behavior.
