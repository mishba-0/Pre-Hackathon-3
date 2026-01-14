import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyASWmSCRrGQRqukvbsXfdCZMZkDq6JWmyw",
  authDomain: "misb-a9a94.firebaseapp.com",
  databaseURL: "https://misb-a9a94-default-rtdb.firebaseio.com",
  projectId: "misb-a9a94",
  storageBucket: "misb-a9a94.appspot.com",
  messagingSenderId: "1052479872942",
  appId: "1:1052479872942:web:9a407896967d3dc5aff23f"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
