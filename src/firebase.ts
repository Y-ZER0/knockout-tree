// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAL44-Oc5K7HIwDdoRLdlHGNW35ixHmI50",
  authDomain: "iteee-cup-3.firebaseapp.com",
  projectId: "iteee-cup-3",
  storageBucket: "iteee-cup-3.firebasestorage.app",
  messagingSenderId: "856906287296",
  appId: "1:856906287296:web:53424c733584a63da84525",
  measurementId: "G-C8LSWB1Q8G",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
