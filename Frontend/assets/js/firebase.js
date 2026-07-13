// Firebase SDK imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";

// Replace with YOUR Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyADzVJvVtLDqt2fuSNeYDxPObnQlSN668k",
  authDomain: "portfolio-website-9da6f.firebaseapp.com",
  projectId: "portfolio-website-9da6f",
  storageBucket: "portfolio-website-9da6f.firebasestorage.app",
  messagingSenderId: "438967798730",
  appId: "1:438967798730:web:1f7a78fcae5073f7745d33"
};

const app = initializeApp(firebaseConfig);
console.log(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
console.log("Firebase Connected Successfully!");