// Firebase App via CDN
import { initializeApp } 
  from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDmr9-wgh1ovDpNBDNxCQMnId5xr3x3xuI",
  authDomain: "money-note-v2.firebaseapp.com",
  projectId: "money-note-v2",
  storageBucket: "money-note-v2.appspot.com",
  messagingSenderId: "521261253146",
  appId: "1:521261253146:web:6bfe636737d5efef5507a3"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
