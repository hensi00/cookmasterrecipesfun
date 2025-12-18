import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// REPLACE THESE WITH YOUR ACTUAL FIREBASE CONFIG FROM CONSOLE
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || "AIzaSyDummyKeyForBuildathon",
  authDomain: "cookmaster-app.firebaseapp.com",
  projectId: "cookmaster-app",
  storageBucket: "cookmaster-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
