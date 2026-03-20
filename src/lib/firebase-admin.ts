'use server';
import admin from 'firebase-admin';
import { getApps, initializeApp, cert, App } from 'firebase-admin/app';

// This function is memoized, so it will only be called once.
async function getServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
  }
  return null;
}

export async function initializeAdminApp(): Promise<App> {
  const existingApps = getApps();
  if (existingApps.length > 0) {
    return existingApps[0];
  }

  const serviceAccount = await getServiceAccount();

  if (!serviceAccount) {
    // In a production environment, you might want to throw an error
    // or handle this case more gracefully. For local development,
    // this might be expected if the env var isn't set.
    console.warn("Firebase Admin service account key not found in environment variables. Admin features will not work.");
    // Return a dummy/uninitialized app or throw an error, depending on desired behavior
    // For now, let's throw to make it clear that admin features are unavailable.
    throw new Error("Cannot initialize Firebase Admin: Service account key is missing.");
  }

  return initializeApp({
    credential: cert(serviceAccount),
    // You can add your databaseURL here if you have one
    // databaseURL: `https://${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}.firebaseio.com`
  });
}

    