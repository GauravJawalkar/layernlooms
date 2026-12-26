import {
  collection,
  addDoc,
  getDocsFromServer,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  doc,
  deleteDoc,
  type Timestamp,
} from "firebase/firestore";
import { db } from "../firebase";

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
  createdAt?: Timestamp | Date | { toMillis?: () => number; toDate?: () => Date };
  read: boolean;
}

export async function saveContact(data: Omit<ContactSubmission, "id" | "createdAt" | "read">) {
  if (!db) {
    throw new Error("Unable to connect to database. Please email info@layernlooms.com directly.");
  }
  const docRef = await addDoc(collection(db, "contacts"), {
    ...data,
    read: false,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getAllContacts() {
  if (!db) return [];
  const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
  const snap = await getDocsFromServer(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as ContactSubmission[];
}

export async function markContactRead(id: string) {
  await updateDoc(doc(db, "contacts", id), { read: true });
}

export async function deleteContact(id: string) {
  await deleteDoc(doc(db, "contacts", id));
}
