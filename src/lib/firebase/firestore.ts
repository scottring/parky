import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  DocumentReference,
  QueryConstraint,
  Timestamp,
} from 'firebase/firestore';
import { db } from './config';

// Generic helper to get a document
export async function getDocument<T>(
  collectionName: string,
  docId: string
): Promise<T | null> {
  const docRef = doc(db, collectionName, docId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as T;
  }
  return null;
}

// Generic helper to get documents from a collection
export async function getDocuments<T>(
  collectionName: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const q = query(collection(db, collectionName), ...constraints);
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as T[];
}

// Generic helper to get user subcollection documents
export async function getUserSubcollection<T>(
  userId: string,
  subcollectionName: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const q = query(
    collection(db, 'users', userId, subcollectionName),
    ...constraints
  );
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as T[];
}

// Generic helper to add/set a document in user subcollection
export async function setUserDocument<T extends object>(
  userId: string,
  subcollectionName: string,
  docId: string,
  data: T,
  merge: boolean = false
): Promise<void> {
  const docRef = doc(db, 'users', userId, subcollectionName, docId);
  await setDoc(
    docRef,
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge }
  );
}

// Generic helper to update a document in user subcollection
export async function updateUserDocument<T extends object>(
  userId: string,
  subcollectionName: string,
  docId: string,
  data: Partial<T>
): Promise<void> {
  const docRef = doc(db, 'users', userId, subcollectionName, docId);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

// Generic helper to delete a document from user subcollection
export async function deleteUserDocument(
  userId: string,
  subcollectionName: string,
  docId: string
): Promise<void> {
  const docRef = doc(db, 'users', userId, subcollectionName, docId);
  await deleteDoc(docRef);
}

// Helper to get a user subcollection document
export async function getUserDocument<T>(
  userId: string,
  subcollectionName: string,
  docId: string
): Promise<T | null> {
  const docRef = doc(db, 'users', userId, subcollectionName, docId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as T;
  }
  return null;
}

// Convert Firestore Timestamp to Date
export function timestampToDate(timestamp: Timestamp | Date | undefined): Date {
  if (!timestamp) return new Date();
  if (timestamp instanceof Date) return timestamp;
  return timestamp.toDate();
}

// Get today's date string in YYYY-MM-DD format
export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

// Re-export commonly used functions
export { collection, doc, query, where, orderBy, limit, serverTimestamp };
