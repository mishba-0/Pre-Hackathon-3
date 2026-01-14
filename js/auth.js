import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  doc, setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const password = document.getElementById("password");

window.signup = async () => {
  try {
    const res = await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value
    );

    //  SAVE EXTRA DATA
    await setDoc(doc(db, "users", res.user.uid), {
      name: name.value,
      phone: phone.value,
      age: age.value,
      email: email.value,
      createdAt: new Date()
    });

    alert("Signup Successful");
    location.href = "login.html";

  } catch (err) {
    alert(err.message);
  }
};
