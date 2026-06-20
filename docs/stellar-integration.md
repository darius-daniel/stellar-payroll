# Stellar Integration Layer

This layer acts as an abstraction over the official `stellar-sdk`.

## Responsibilities
- Account creation and sponsorship.
- Transaction building and signing.
- Submitting batches of payments.
- Handling retries and network errors.

## Architecture
The integration layer exposes a unified `PaymentService` interface so the web application does not need to handle raw Stellar XDR or key management directly.

## Security
- Private keys should never be stored in plain text.
- We will integrate with browser extensions like Freighter for client-side signing where applicable, and use secure KMS for automated batch runs.
