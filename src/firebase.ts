// Firebase initialization
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyChj62jNzi0xy58cUj2Td1Xvhcf3iT1tPU',
  authDomain: 'currencypredict-29765.firebaseapp.com',
  projectId: 'currencypredict-29765',
  storageBucket: 'currencypredict-29765.firebasestorage.app',
  messagingSenderId: '920728782337',
  appId: '1:920728782337:web:6c908067359fdaa6636200',
  measurementId: 'G-MSRNTYNZ9V',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
