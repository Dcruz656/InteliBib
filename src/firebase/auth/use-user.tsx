
'use client';

import { useState, useEffect } from 'react';
import { Auth, User, onAuthStateChanged } from 'firebase/auth';
import { useAuth } from '@/firebase/provider'; // Assuming useAuth is in provider

export interface UserAuthHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export const useUser = (): UserAuthHookResult => {
  const auth = useAuth(); // This hook will throw if Auth is not available

  const [userAuthState, setUserAuthState] = useState<UserAuthHookResult>({
    user: auth.currentUser, // Initialize with current user if available
    isUserLoading: true,      // Start as loading
    userError: null,
  });

  useEffect(() => {
    // If the auth service is not available, we can't determine auth state.
    if (!auth) {
      setUserAuthState({ user: null, isUserLoading: false, userError: new Error("Firebase Auth service is not available.") });
      return;
    }
    
    // Set loading state to true when the effect runs for a new `auth` instance
    setUserAuthState(prevState => ({ ...prevState, isUserLoading: true }));

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        // Auth state has been determined
        setUserAuthState({ user: firebaseUser, isUserLoading: false, userError: null });
      },
      (error) => {
        // An error occurred within the auth listener itself
        console.error("useUser: onAuthStateChanged error:", error);
        setUserAuthState({ user: null, isUserLoading: false, userError: error });
      }
    );

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [auth]); // Re-run the effect if the auth instance changes

  return userAuthState;
};
