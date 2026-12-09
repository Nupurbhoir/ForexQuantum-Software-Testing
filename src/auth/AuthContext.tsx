import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { auth, db } from '../firebase';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut as fbSignOut,
  User as FirebaseUser,
  setPersistence,
  browserLocalPersistence,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';

export type AuthUser = {
  uid: string;
  email: string;
  name: string;
};

type AuthModalView = 'signin' | 'signup' | null;

type AuthContextType = {
  user: AuthUser | null;
  loading: boolean;
  openAuth: (view: Exclude<AuthModalView, null>) => void;
  closeAuth: () => void;
  authView: AuthModalView;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  error: string | null;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapFirebaseUser(u: FirebaseUser | null): AuthUser | null {
  if (!u) return null;
  return {
    uid: u.uid,
    email: u.email || '',
    name: u.displayName || u.email?.split('@')[0] || 'User',
  };
}

function humanizeFirebaseError(code: string, message: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    default:
      return message || 'Authentication error. Please try again.';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authView, setAuthView] = useState<AuthModalView>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Ensure local persistence so sessions survive reload
    setPersistence(auth, browserLocalPersistence).catch(() => {});

    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      const mapped = mapFirebaseUser(fbUser);
      setUser(mapped);
      // Ensure user profile in Firestore
      if (mapped) {
        const ref = doc(db, 'users', mapped.uid);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          await setDoc(ref, {
            uid: mapped.uid,
            email: mapped.email,
            name: mapped.name,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          // update last seen/updatedAt
          await updateDoc(ref, { updatedAt: serverTimestamp() });
        }
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const openAuth = useCallback((view: Exclude<AuthModalView, null>) => {
    setError(null);
    setAuthView(view);
  }, []);

  const closeAuth = useCallback(() => {
    setAuthView(null);
    setError(null);
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    setError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) {
        await updateProfile(cred.user, { displayName: name });
      }
      setUser(mapFirebaseUser(auth.currentUser));
      setAuthView(null);
    } catch (e: any) {
      setError(humanizeFirebaseError(e.code, e.message));
      throw e;
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setUser(mapFirebaseUser(auth.currentUser));
      setAuthView(null);
    } catch (e: any) {
      setError(humanizeFirebaseError(e.code, e.message));
      throw e;
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      await fbSignOut(auth);
      setUser(null);
    } catch (e: any) {
      setError(humanizeFirebaseError(e.code, e.message));
      throw e;
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setUser(mapFirebaseUser(auth.currentUser));
      setAuthView(null);
    } catch (e: any) {
      // If user closes popup, avoid noisy error
      if (e?.code === 'auth/popup-closed-by-user') return;
      setError(humanizeFirebaseError(e.code, e.message));
      throw e;
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo(
    () => ({ user, loading, openAuth, closeAuth, authView, signIn, signUp, signOut, signInWithGoogle, error, clearError }),
    [user, loading, openAuth, closeAuth, authView, signIn, signUp, signOut, signInWithGoogle, error, clearError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
