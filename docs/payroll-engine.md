# Payroll Engine

The Payroll Engine is responsible for calculating totals, handling batches, and moving state from `DRAFT` to `EXECUTING` to `PAID`.

## State Machine
- `DRAFT`: Payroll is being constructed. Employees can be added/removed.
- `LOCKED`: Payroll totals are calculated and approved by admin.
- `EXECUTING`: Payments are being submitted to the Stellar network.
- `PAID`: All payments confirmed.
- `FAILED`: One or more payments failed. Requires manual intervention.

## Components
- **Batch Processor**: Groups multiple employee payments into a single Stellar transaction where possible.
- **Ledger Sync**: Listens to Stellar network responses to update internal state.
