import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD9CBiAd4IEEje5vIA37C9iWeBkTxo4CEU",
  authDomain: "healthcare-app-dc5ee.firebaseapp.com",
  projectId: "healthcare-app-dc5ee",
  storageBucket: "healthcare-app-dc5ee.firebasestorage.app",
  messagingSenderId: "725493902208",
  appId: "1:725493902208:web:042633470ad590a3092f65",
  measurementId: "G-LZGCELS2X8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);