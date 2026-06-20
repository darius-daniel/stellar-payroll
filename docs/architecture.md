# Architecture

Stellar Payroll is built as a monorepo using Turborepo.

## Apps
- **`apps/web`**: Next.js dashboard for admins to manage companies and run payroll.
- **`apps/docs`**: Next.js site for public documentation and contributor guides.

## Packages
- **`@stellar-payroll/ui`**: Shared React components.
- **`@stellar-payroll/database`**: Prisma schema and clients for Postgres.
- **`@stellar-payroll/stellar-sdk`**: Wrappers around `stellar-sdk` for our specific use cases.
- **`@stellar-payroll/shared`**: Types, constants, and utilities shared across all apps and packages.
