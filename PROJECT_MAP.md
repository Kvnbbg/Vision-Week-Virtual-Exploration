# Project map: Flutter, Slim and realtime exploration prototype

## Where you are

Read [ARCHITECTURE.md](ARCHITECTURE.md). Flutter covers interface and client actions; HTTP calls go to Slim; a separate WebSocket process handles realtime traffic. [Schema](lib/database/create_tables.sql) documents the starting data model.

## What you can change

Pick one layer: onboarding, Flutter screen, API contract, or schema/test documentation. Check the API and realtime paths separately.

## What stays out of scope

Use local test data. Do not assume real billing, live hosting, hardware VR support, or compliance certification. No changes to production, access rules, payment settings or customer data without a scoped request.

## Interactions, units and invariants

User action → UI → HTTP API or realtime event → UI feedback. For latency, measure from input to visible response in milliseconds and include device and route. An offline cache hit is not a network response. For every counter define what happened and whether retries count.

## Resources and verification

Start with the smallest local layer, then build only the target platform. Use a disposable database for schema tests. Report the exact Flutter/PHP job status rather than expecting one green job to validate all layers.

## Mission brief: go, hold or return

- **Go:** the task, permitted paths, test environment and safe return point are clear. Record the branch or starting commit.
- **Hold:** a dependency, credential, unverified measurement or unclear permission blocks the next step. Do not spend or consume a shared quota to see what happens.
- **Return:** stop on an unexpected write, use the project's documented recovery route, and preserve the error and the last known state. A reversible local edit is not the same as a live deployment.

Report the observation, unit and window; for an actual budget, use `remaining = approved limit − measured usage`. If either value is unknown, the remainder is unknown. A game resource follows its documented rules, not the compute or money budget.

## Before handing back a change

State the affected paths, one useful outcome, the command or manual check actually run, and the remaining uncertainty. Choose the smallest repeatable check before running a full stack. For any resource you touch, define its unit, what can change it, its bounds, and the zero or error case. Do not silently turn a quota, game balance or activity count into money.
