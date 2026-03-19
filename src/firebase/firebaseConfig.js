import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBeMyg6B-_34PxDZxurfRoFkBkYPkacEco",
  authDomain: "portfolio-4fa03.firebaseapp.com",
  projectId: "portfolio-4fa03",
  storageBucket: "portfolio-4fa03.firebasestorage.app",
  messagingSenderId: "662921350239",
  appId: "1:662921350239:web:ce7b8852f3b47c97059fea",
  measurementId: "G-CR4T97F6DR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
