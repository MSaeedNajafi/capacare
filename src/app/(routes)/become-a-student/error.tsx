'use client';

import { ErrorBoundary } from 'src/components/error-boundary';

export default function BecomeAStudentError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorBoundary error={error} reset={reset} />;
}
