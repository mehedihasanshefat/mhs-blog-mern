import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getEvn } from "./getEnv";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: getEvn("VITE_FIREBASE_API"),
  authDomain: "mern-blog-f9667.firebaseapp.com",
  projectId: "mern-blog-f9667",
  storageBucket: "mern-blog-f9667.firebasestorage.app",
  messagingSenderId: "721968213989",
  appId: "1:721968213989:web:0317d080b08fa73cf8490c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
