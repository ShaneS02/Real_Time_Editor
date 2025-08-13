// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBdsgUyHbgbsTObfluujsDYVdP9vdB16jg",
    authDomain: "real-time-editor-8a45b.firebaseapp.com",
    projectId: "real-time-editor-8a45b",
    storageBucket: "real-time-editor-8a45b.firebasestorage.app",
    messagingSenderId: "12974140723",
    appId: "1:12974140723:web:2f560af9654040f790e246"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize authentication and database 
export const auth = getAuth(app);
export const db = getFirestore(app);