// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "authexamnotes-6c86e.firebaseapp.com",
  projectId: "authexamnotes-6c86e",
  storageBucket: "authexamnotes-6c86e.firebasestorage.app",
  messagingSenderId: "55890122551",
  appId: "1:55890122551:web:fae6af2efdbf3797712cb2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };
