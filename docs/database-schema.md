# Database Schema

We will use PostgreSQL as the primary database.

## Core Tables

### `companies`
- `id`: UUID
- `name`: String
- `stellar_account_id`: String (Public Key)

### `employees`
- `id`: UUID
- `company_id`: UUID
- `name`: String
- `base_salary`: Decimal
- `stellar_wallet_address`: String

### `payroll_runs`
- `id`: UUID
- `company_id`: UUID
- `status`: Enum
- `total_amount`: Decimal
- `executed_at`: Timestamp

### `payments`
- `id`: UUID
- `payroll_run_id`: UUID
- `employee_id`: UUID
- `amount`: Decimal
- `stellar_tx_hash`: String
- `status`: Enum
