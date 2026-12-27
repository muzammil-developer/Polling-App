import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
const firebaseConfig = {
  apiKey: "AIzaSyB8bPgPTVilqPJojQUQrms8lMHBrC6IJvg",
  authDomain: "react-firebase-a690d.firebaseapp.com",
  databaseURL: "https://react-firebase-a690d-default-rtdb.firebaseio.com",
  projectId: "react-firebase-a690d",
  storageBucket: "react-firebase-a690d.firebasestorage.app",
  messagingSenderId: "1081663367872",
  appId: "1:1081663367872:web:6f74ed344628eaccde1b25",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
