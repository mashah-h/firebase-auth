// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCrHQlx_S7_anUllKLxg2SeBkgwxFRo2-k",
  authDomain: "react-app-7ce93.firebaseapp.com",
  projectId: "react-app-7ce93",
  storageBucket: "react-app-7ce93.firebasestorage.app",
  messagingSenderId: "819298419641",
  appId: "1:819298419641:web:21e1e16ec72c595a10ac68"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export { db , auth};

