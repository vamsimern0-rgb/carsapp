// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhTba1ky2NrBsaKp6CQ-xc_Fv50gRA0xU",
  authDomain: "car-rentals-afb5a.firebaseapp.com",
  projectId: "car-rentals-afb5a",
  storageBucket: "car-rentals-afb5a.firebasestorage.app",
  messagingSenderId: "100709862416",
  appId: "1:100709862416:web:a76785bb4546f48a328e95"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);