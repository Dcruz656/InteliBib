
'use server';

import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeAdminApp } from '@/lib/firebase-admin';

export async function deleteUser(uid: string) {
  try {
    const adminApp = await initializeAdminApp();
    const auth = getAuth(adminApp);
    const firestore = getFirestore(adminApp);

    // Delete from Firebase Authentication
    await auth.deleteUser(uid);

    // Delete from Firestore
    await firestore.collection('users').doc(uid).delete();

    return { success: true };
  } catch (error) {
    console.error('Failed to delete user:', error);
    // It's better to re-throw or return a specific error structure
    // so the client can handle it gracefully.
    throw new Error('Failed to delete user.');
  }
}

export async function updateUserRoleByEmail(email: string, role: 'user' | 'bibliotecario' | 'superadmin') {
  try {
    const adminApp = await initializeAdminApp();
    const auth = getAuth(adminApp);
    const firestore = getFirestore(adminApp);

    // Get user by email
    const userRecord = await auth.getUserByEmail(email);
    if (!userRecord) {
      throw new Error('User not found.');
    }
    const uid = userRecord.uid;

    // Update role in Firestore
    const userDocRef = firestore.collection('users').doc(uid);
    await userDocRef.update({ role: role });
    
    // Optional: Set a custom claim as well for backend/rules validation
    await auth.setCustomUserClaims(uid, { role });

    return { success: true, message: `Role for ${email} updated to ${role}.` };
  } catch (error: any) {
    console.error('Failed to update user role:', error);
    if (error.code === 'auth/user-not-found') {
        return { success: false, error: 'No se encontró ningún usuario con ese correo electrónico.' };
    }
    return { success: false, error: 'Failed to update user role.' };
  }
}

export async function clearUserDebt(uid: string) {
    try {
      const adminApp = await initializeAdminApp();
      const firestore = getFirestore(adminApp);
  
      // Get user by UID to ensure they exist
      const userDocRef = firestore.collection('users').doc(uid);
      const userDoc = await userDocRef.get();
      if (!userDoc.exists) {
        throw new Error('User not found.');
      }
      
      // Update debtAmount in Firestore
      await userDocRef.update({ debtAmount: 0 });
  
      return { success: true, message: `Debt for user ${uid} cleared.` };
    } catch (error: any) {
      console.error('Failed to clear user debt:', error);
      return { success: false, error: 'Failed to clear user debt.' };
    }
}

export async function clearAllDebts() {
    try {
      const adminApp = await initializeAdminApp();
      const firestore = getFirestore(adminApp);
  
      const usersSnapshot = await firestore.collection('users').where('debtAmount', '>', 0).get();
      
      if (usersSnapshot.empty) {
        return { success: true, message: 'No users with outstanding debt found.' };
      }
  
      const batch = firestore.batch();
      usersSnapshot.docs.forEach(doc => {
        batch.update(doc.ref, { debtAmount: 0 });
      });
  
      await batch.commit();
  
      return { success: true, message: `Cleared debt for ${usersSnapshot.size} users.` };
    } catch (error: any) {
      console.error('Failed to clear all user debts:', error);
      return { success: false, error: 'Failed to clear all user debts.' };
    }
}
    
