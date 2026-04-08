import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase SDK with real config
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

export const initializeFirebase = async () => {
  try {
    await setPersistence(auth, browserLocalPersistence);
    console.log('Firebase Auth persistence set to local');
    
    // Test connection to Firestore
    try {
      console.log(`Testing Firestore connection to database: ${firebaseConfig.firestoreDatabaseId}`);
      await getDocFromServer(doc(db, 'test', 'connection'));
      console.log('Firestore connection test successful');
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error("Firestore connection failed: the client is offline. Please check your Firebase configuration.");
      } else {
        // Log other errors but don't block initialization
        console.warn('Firestore connection test warning:', error);
      }
    }
  } catch (error) {
    console.error('Erro ao inicializar Firebase:', error);
  }
  return app;
};

export default app;
