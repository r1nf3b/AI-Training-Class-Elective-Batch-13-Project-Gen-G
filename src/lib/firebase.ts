import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

async function initFirebase() {
  if (app) return { app, db, auth };

  let firebaseConfig: any = {};
  try {
    const configPath = '../../firebase-applet-config.json';
    // @ts-ignore
    firebaseConfig = await import(/* @vite-ignore */ configPath).then(m => m.default);
  } catch (e) {
    console.warn("Firebase config not found. App will run in limited mode.");
  }

  if (!firebaseConfig || !firebaseConfig.projectId) {
    console.warn("Firebase config not found or invalid. App will run in limited mode.");
    return { app: null, db: null, auth: null };
  }

  app = initializeApp(firebaseConfig);
  // @ts-ignore
  db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  auth = getAuth(app);

  return { app, db, auth };
}

export { initFirebase };
