// src/firebase/firebase.config.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBdK3St9v4yIlk-sg8gNJRnAhROsq5o4Pk",
  authDomain: "tree-7f572.firebaseapp.com",
  projectId: "tree-7f572",
  storageBucket: "tree-7f572.appspot.com",
  messagingSenderId: "315423910623",
  appId: "1:315423910623:web:a9267dc5ae248d3135976a",
  measurementId: "G-DRZL1T4P0Q"
};

// 初始化 Firebase
const app = initializeApp(firebaseConfig);

// 初始化服務
const analytics = getAnalytics(app);
const db = getFirestore(app);      // Firestore 資料庫
const auth = getAuth(app);         // Firebase Auth 驗證

// 匯出讓其他檔案使用
export { app, db, auth, analytics };

