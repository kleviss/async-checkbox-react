# Project Overview: Async Checkbox Pattern (React 19 + Next.js 15)

## Purpose
To demonstrate an "Optimistic Loading" UX pattern for boolean states where:
1. **Immediate Feedback**: Interaction triggers a loading state instantly.
2. **Visual Stability**: The checkbox remains visible but disabled/dimmed, with a spinner overlay, preventing layout shifts.
3. **Robust Error Handling**: Reverts state and notifies via Snackbar on server failure.

## Stack & Key Hooks
- **Framework**: Next.js 15 (App Router)
- **Library**: React 19 RC
- **UI**: Material UI (MUI)

### 1. Server Action (`src/actions/toggle-check.ts`)
- **Role**: The single source of truth.
- **Behavior**: Receives current state, waits 1.5s, randomly fails (30%), and returns the new state or error.
- **Why**: Simulates real-world latency and reliability issues (e.g., API calls, DB writes).

### 2. `useActionState` (formerly `useFormState`)
- **Usage**: `const [state, action, isPending] = useActionState(serverAction, initialState)`
- **Function**: Manages the lifecycle of the server action.
- **Benefit**: Provides built-in `pending` states and manages the return values (data/errors) from the server action automatically.

### 3. `useOptimistic`
- **Usage**: `const [optimisticState, setOptimisticState] = useOptimistic(...)`
- **Function**: Decouples the **visual state** from the **server state**.
- **Key Logic**:
  - We don't optimistically *flip the checkmark* (checked/unchecked).
  - Instead, we optimistically **set the status to 'loading'**.
  - This allows the UI to react *instantly* to the click (showing the spinner) while waiting for the server to confirm the new boolean value.

### 4. `startTransition`
- **Function**: Wraps the state update to mark it as a transition.
- **Why**: Required to trigger the optimistic update and the server action concurrently without blocking the UI.

## UX Pattern: "Spinner Overlay"
Instead of replacing the checkbox icon (which causes "jumping"):
1. **Preserve**: The checkbox remains rendered.
2. **Dim**: Opacity reduced to 0.5.
3. **Overlay**: An absolute-positioned `CircularProgress` sits on top.
4. **Lock**: `pointer-events: none` prevents spam clicking during the transition.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
