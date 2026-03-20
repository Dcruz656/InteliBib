
'use client';

import { useEffect, useState } from 'react';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc, increment } from 'firebase/firestore';
import { Eye } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export function VisitorCounter() {
  const firestore = useFirestore();

  // Define the document reference for the visitor count
  const counterRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'siteStats', 'visitorCount');
  }, [firestore]);

  // Fetch the data using useDoc
  const { data: counterData, isLoading } = useDoc<{ count: number }>(counterRef);

  useEffect(() => {
    // This effect runs only once on the client side after the component mounts
    if (typeof window !== 'undefined' && firestore) {
      const sessionVisited = sessionStorage.getItem('intellib_visited');

      if (!sessionVisited) {
        // Mark as visited for this session to prevent multiple increments
        sessionStorage.setItem('intellib_visited', 'true');
        
        const docRef = doc(firestore, 'siteStats', 'visitorCount');
        
        // Perform a non-blocking write to increment the counter.
        // With the updated security rules, this should succeed for all users.
        setDoc(docRef, { count: increment(1) }, { merge: true });
      }
    }
  }, [firestore]); // Depend only on firestore

  if (isLoading) {
    return <Skeleton className="h-6 w-28" />;
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <Eye className="h-4 w-4" />
      <span>Visitantes:</span>
      <span className="font-bold">{counterData?.count?.toLocaleString() ?? 0}</span>
    </div>
  );
}
