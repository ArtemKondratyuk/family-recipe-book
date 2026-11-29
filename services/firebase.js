// services/firebase.js
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDXgZiZAQOyEtURbtC-QfeUPhQLV-TE73Y",
  authDomain: "family-recipe-book-59002.firebaseapp.com",
  projectId: "family-recipe-book-59002",
  storageBucket: "family-recipe-book-59002.firebasestorage.app",
  messagingSenderId: "752026793550",
  appId: "1:752026793550:web:b7ebf416cd3be6f4ebf51f"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const recipesCol = collection(db, "recipes");

export async function fetchRecipes() {
  const q = query(recipesCol, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data()
  }));
}

export async function addRecipe(recipeData) {
  const payload = {
    ...recipeData,
    createdAt: Date.now()
  };
  const docRef = await addDoc(recipesCol, payload);
  return {
    id: docRef.id,
    ...payload
  };
}

export async function updateRecipe(id, recipeData) {
  const docRef = doc(db, "recipes", id);
  await updateDoc(docRef, recipeData);
}

export async function deleteRecipe(id) {
  const docRef = doc(db, "recipes", id);
  await deleteDoc(docRef);
}