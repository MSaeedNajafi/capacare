/**
 * A React component that provides error boundary functionality for graceful error handling
 */

import { useEffect } from 'react';

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
  message?: string;
}

export const ErrorBoundary = ({ error, reset, message = "We're sorry, but we couldn't load the content." }: ErrorBoundaryProps) => {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Page error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h2 className="mb-4 text-2xl font-bold">Something went wrong!</h2>
      <p className="mb-4 text-gray-600">{message}</p>
      <button className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
};
