import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
  User,
  UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';
import type { UserProfile } from '@/types/user.types';

export async function signUp(
  email: string,
  password: string,
  displayName: string
): Promise<UserCredential> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);

  // Update display name
  await updateProfile(credential.user, { displayName });

  // Create user profile in Firestore
  const userProfile: Partial<UserProfile> = {
    uid: credential.user.uid,
    email: credential.user.email!,
    displayName,
    createdAt: new Date(),
    updatedAt: new Date(),
    hasDBS: false,
    primaryMedications: [],
    weeklyExerciseGoal: 150,
    preferredExerciseTypes: [],
    accessibilitySettings: {
      largeTargets: true,
      highContrast: false,
      reduceMotion: false,
      voiceControl: false,
      fontSize: 'normal',
    },
    totalPoints: 0,
    currentStreak: 0,
    longestStreak: 0,
    level: 1,
    badgeCount: 0,
  };

  await setDoc(doc(db, 'users', credential.user.uid), {
    ...userProfile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return credential;
}

export async function signIn(
  email: string,
  password: string
): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signOut(): Promise<void> {
  return firebaseSignOut(auth);
}

export async function resetPassword(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email);
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      ...data,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as UserProfile;
  }

  return null;
}

export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
