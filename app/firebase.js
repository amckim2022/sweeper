// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDT6PF64wVLehM9HqLG5blmVKe33TWWy4E",
  authDomain: "sweeper-8d930.firebaseapp.com",
  projectId: "sweeper-8d930",
  storageBucket: "sweeper-8d930.appspot.com",
  messagingSenderId: "773385597136",
  appId: "1:773385597136:web:16922e448f1839c9d2aed5",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
