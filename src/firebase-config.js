// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "ADD NECESSARY INFO",
    authDomain: "ADD NECESSARY INFO",
    projectId: "ADD NECESSARY INFO",
    storageBucket: "ADD NECESSARY INFO",
    messagingSenderId: "ADD NECESSARY INFO",
    appId: "ADD NECESSARY INFO"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize authentication and database 
export const auth = getAuth(app);
export const db = getFirestore(app);