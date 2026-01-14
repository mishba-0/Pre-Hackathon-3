import { db, auth, storage } from "./firebase.js";
import {
  collection, addDoc, getDocs, deleteDoc, doc, updateDoc, getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import {
  ref, uploadBytes, getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const title = document.getElementById("title");
const content = document.getElementById("content");
const category = document.getElementById("category");
const image = document.getElementById("image");

const params = new URLSearchParams(location.search);
const blogId = params.get("id");

if (blogId) {
  const snap = await getDoc(doc(db, "blogs", blogId));
  const b = snap.data();
  title.value = b.title;
  content.value = b.content;
  category.value = b.category;
}

window.addBlog = async () => {
  let imageUrl = "";
  if (image.files[0]) {
    const imgRef = ref(storage, `blogs/${Date.now()}`);
    await uploadBytes(imgRef, image.files[0]);
    imageUrl = await getDownloadURL(imgRef);
  }

  if (blogId) {
    await updateDoc(doc(db, "blogs", blogId), {
      title: title.value,
      content: content.value,
      category: category.value,
      ...(imageUrl && { image: imageUrl })
    });
  } else {
    await addDoc(collection(db, "blogs"), {
      title: title.value,
      content: content.value,
      category: category.value,
      image: imageUrl,
      userId: auth.currentUser.uid,
      createdAt: new Date()
    });
  }
  location.href = "index.html";
};
