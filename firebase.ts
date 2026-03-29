import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDydvs6FdRQOJE9zzgLPXfCXk-RQf9aRNo",
  authDomain: "edta-portfolio.firebaseapp.com",
  projectId: "edta-portfolio",
  storageBucket: "edta-portfolio.firebasestorage.app",
  messagingSenderId: "418662646222",
  appId: "1:418662646222:web:e90e56f55b47322a47eb9f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
