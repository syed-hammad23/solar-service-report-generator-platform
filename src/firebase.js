import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const app = initializeApp({
  apiKey: "AIzaSyBidpqWKEVjP8IcLHDgfhpS_vnU8ILkaT8",
  authDomain: "tandurust-app.firebaseapp.com",
  projectId: "tandurust-app",
  storageBucket: "tandurust-app.firebasestorage.app",
  messagingSenderId: "912136023390",
  appId: "1:912136023390:web:e598a19c33ddaaee3173cf",
});
export const db = getFirestore(app);
