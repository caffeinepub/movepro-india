# Specification

## Summary
**Goal:** Add a Motoko backend to accept, validate, and persist landing-page quote requests, and connect the frontend quote form to submit to the canister.

**Planned changes:**
- Implement `submitQuoteRequest` in `backend/main.mo` to accept quote form fields, validate inputs, generate a unique request id, and return a success/error result.
- Persist submitted quote requests in canister stable storage so they survive upgrades (using stable variables and upgrade hooks as needed).
- Implement a query API in `backend/main.mo` (e.g., `listQuoteRequests`) to read stored quote requests with a simple limit (and optionally offset) for admin/debug use.
- Update `frontend/src/components/landing/QuoteSection.tsx` to call the backend on submit and only show success after a successful response; show errors without resetting the form on failure.
- Add React Query hooks in `frontend/src/hooks/useQueries.ts` for submitting quote requests (mutation) and, if needed, listing quote requests (query), using the backend actor from `useActor()`.

**User-visible outcome:** Submitting the quote form sends the request to the backend and shows success only after the request is stored; if submission fails, the user sees a clear error message and the form remains filled.
