import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, query, where, updateDoc, onSnapshot, getDocFromServer } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, User } from "firebase/auth";

// NOTE: In a real app, these would be in environment variables or a config file.
// Since the automatic setup failed, we'll use a placeholder structure.
// The user will need to provide their own config if they want it to work in production.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "placeholder",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "placeholder",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "placeholder",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "placeholder",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "placeholder",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "placeholder"
};

// Check if we have a real config
const isFirebaseEnabled = firebaseConfig.apiKey !== "placeholder" && !!import.meta.env.VITE_FIREBASE_API_KEY;

let app;
let db: any;
let auth: any;
let googleProvider: any;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
} catch (error) {
  console.warn("Firebase initialization failed. Falling back to local mode.", error);
}

export { 
  db, 
  auth,
  googleProvider,
  isFirebaseEnabled,
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  updateDoc, 
  onSnapshot,
  signInWithPopup,
  onAuthStateChanged
};
export type { User };
