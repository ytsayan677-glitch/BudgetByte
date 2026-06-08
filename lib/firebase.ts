import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAWfA5tdsxUc9WftG1979wrDPN4iMF5hL8",
  authDomain: "budgetbyte-eda6e.firebaseapp.com",
  projectId: "budgetbyte-eda6e",
  storageBucket: "budgetbyte-eda6e.firebasestorage.app",
  messagingSenderId: "1037496054813",
  appId: "1:1037496054813:web:a3bbf438f06f03961182f4",
  measurementId: "G-JFGS8HZ884",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;