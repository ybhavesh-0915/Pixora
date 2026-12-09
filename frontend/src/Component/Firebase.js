// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || import.meta.env.VITE_API_KEY_FIRE,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "pixaclone-a9042.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "pixaclone-a9042",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "pixaclone-a9042.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "367957787836",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:367957787836:web:2cca1aced6fdd4255b3cb9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export {auth}