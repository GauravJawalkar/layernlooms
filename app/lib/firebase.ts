import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { app, isFirebaseConfigured } from "./firebase-app";

export { app, isFirebaseConfigured };

let _auth: Auth | null = null;
let _db: Firestore | null = null;

if (isFirebaseConfigured && app) {
  // Only initialize Firebase Auth in the browser so SSR on Cloudflare Workers
  // never crashes with auth/invalid-api-key during module evaluation.
  if (typeof window !== "undefined") {
    try {
      _auth = getAuth(app);
    } catch (err) {
      console.warn("Firebase Auth initialization skipped:", err);
      _auth = null;
    }
  }

  try {
    _db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase Firestore initialization skipped:", err);
    _db = null;
  }
}

export const auth = _auth as Auth;
export const db = _db as Firestore;
export default app;
