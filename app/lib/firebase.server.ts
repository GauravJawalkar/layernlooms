import { getFirestore, type Firestore } from "firebase/firestore";
import { app, isFirebaseConfigured } from "./firebase-app";

let _db: Firestore | null = null;
if (isFirebaseConfigured && app) {
  try {
    _db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase server Firestore initialization skipped:", err);
    _db = null;
  }
}

export const db = _db as Firestore;
export default app;
