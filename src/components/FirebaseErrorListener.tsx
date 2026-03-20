'use client';

import { useState, useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * An invisible component that listens for globally emitted 'permission-error' events.
 * It throws any received error to be caught by Next.js's global-error.tsx.
 */
export function FirebaseErrorListener() {
  const [errorToThrow, setErrorToThrow] = useState<FirestorePermissionError | null>(null);

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      // Set error in state to trigger a re-render where we can throw.
      setErrorToThrow(error);
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, []);

  // If an error has been set in state, throw it to be caught by the error boundary.
  // This happens in a subsequent render after the state is set.
  if (errorToThrow) {
    // We immediately clear the error state before throwing.
    // This prevents the error from being thrown again if the component somehow re-renders
    // after the error boundary catches this but before the component unmounts.
    const error = errorToThrow;
    setErrorToThrow(null);
    throw error;
  }

  // This component renders nothing.
  return null;
}
