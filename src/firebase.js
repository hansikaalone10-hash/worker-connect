import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBbF6VX6jK6WCWgfX_kmaTlseXDRUZ6Ofo",
  authDomain: "worker-connect-87f4c.firebaseapp.com",
  databaseURL: "https://worker-connect-87f4c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "worker-connect-87f4c",
  storageBucket: "worker-connect-87f4c.firebasestorage.app",
  messagingSenderId: "934318491528",
  appId: "1:934318491528:web:48cfd73f94a944adaa1c3d",
  measurementId: "G-Y2Y1CWFV37"
};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

export { db };