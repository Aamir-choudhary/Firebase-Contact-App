// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCkWyzKiveyJtP6AIrvDLZYb56zKDB1i5o",
  authDomain: "vite-contact-5e728.firebaseapp.com",
  projectId: "vite-contact-5e728",
  storageBucket: "vite-contact-5e728.firebasestorage.app",
  messagingSenderId: "1052222523185",
  appId: "1:1052222523185:web:fefd250ee6b8f360e19210",
  measurementId: "G-2JB6WBS2Y8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
