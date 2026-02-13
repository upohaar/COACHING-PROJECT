import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDqAbSxRpfph07v6eBNDgG4iQaQS5IaMWM",
  authDomain: "lms-app-9136e.firebaseapp.com",
  projectId: "lms-app-9136e",
  storageBucket: "lms-app-9136e.firebasestorage.app",
  messagingSenderId: "100837796154",
  appId: "1:100837796154:web:0018c5518b20995ab40803",
  measurementId: "G-2LGWXT4630"
};

// অ্যাপ ইনিশিয়ালাইজ করা
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// বাইরে ব্যবহারের জন্য export করা
export const auth = getAuth(app);