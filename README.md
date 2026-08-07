# Stellar Payroll

An open-source payroll platform powered by Stellar.

Run payroll, execute payments, and maintain transparent records using blockchain infrastructure.

## What problem does this solve?
Traditional payroll systems are opaque, slow, and expensive. Stellar Payroll leverages the Stellar network to execute global payments near-instantly with minimal fees. This monorepo contains the entire stack needed to run a comprehensive, blockchain-powered payroll system.

## Quick Start

```bash
git clone https://github.com/your-org/stellar-payroll.git
cd stellar-payroll
bun install
bun run dev
```

## Architecture

```text
stellar-payroll/
├── actions/      # Next.js Server Actions
├── app/          # Next.js App Router (pages, layouts, and API routes)
├── components/   # Shared UI components
├── docs/         # Markdown design and architecture documents
├── features/     # Feature-based modules
│   ├── companies/# Company management
│   ├── employees/# Employee directory
│   ├── payroll/  # Payroll runs and engine logic
│   └── reports/  # Reporting module
├── lib/          # Core infrastructure boundaries
│   ├── db/       # Database clients
│   └── stellar/  # Stellar SDK wrappers and payment execution
├── prisma/       # Prisma schema and migrations
├── public/       # Static assets
├── types/        # Shared TypeScript types
└── utils/        # Shared helper functions
```

## Good First Issues

- Add employee search functionality
- Create payroll status badge component
- Improve empty state for payroll page
