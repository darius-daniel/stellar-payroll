# Stellar Payroll

An open-source payroll platform powered by Stellar.

Run payroll, execute payments, and maintain transparent records using blockchain infrastructure.

## What problem does this solve?
Traditional payroll systems are opaque, slow, and expensive. Stellar Payroll leverages the Stellar network to execute global payments near-instantly with minimal fees. This monorepo contains the entire stack needed to run a comprehensive, blockchain-powered payroll system.

## Quick Start

```bash
git clone https://github.com/your-org/stellar-payroll.git
cd stellar-payroll
npm install
npm run dev
```

## Architecture

```text
src/
├── app/          # Next.js App Router (pages and layouts)
├── components/   # Shared UI components
├── lib/
│   ├── stellar/  # Stellar SDK wrapper and payment logic
│   ├── db/       # Prisma schema and database clients
│   └── payroll/  # Payroll batching and engine logic
├── utils/      
    └── types/      # Shared TypeScript types
    └── actions/    # Next.js Server Actions    
```

## Good First Issues

- Add employee search functionality
- Create payroll status badge component
- Improve empty state for payroll page
