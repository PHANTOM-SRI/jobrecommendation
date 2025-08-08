import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyDAwhcl_n5uCoTDxrziP8-V86FyURdbEyI",
  authDomain: "jobmatchsystempro.firebaseapp.com",
  projectId: "jobmatchsystempro",
  storageBucket: "jobmatchsystempro.appspot.app",
  messagingSenderId: "270188385683",
  appId: "1:270188385683:web:4eab04bf7bdd24e5130466",
  measurementId: "G-V745QY9T6C"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { app };