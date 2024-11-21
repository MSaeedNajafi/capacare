'use client';

import { ErrorBoundary } from 'src/components/error-boundary';

export default function BecomeATrainerError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorBoundary error={error} reset={reset} />;
}
