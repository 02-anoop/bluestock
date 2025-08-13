import { initializeApp as initializeFirebaseApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

let app;
let auth;

export const initializeApp = () => {
    try {
        if (!app) {
            app = initializeFirebaseApp(firebaseConfig);
            auth = getAuth(app);
            console.log("Firebase initialized successfully on the frontend.");
        }
    } catch (error) {
        console.error("Firebase frontend initialization error:", error);
        if (!firebaseConfig.apiKey) {
            console.error("VITE_FIREBASE_API_KEY is missing in your frontend/.env file.");
        }
    }
};

export { auth };