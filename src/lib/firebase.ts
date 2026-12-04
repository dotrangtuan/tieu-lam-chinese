import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: 'AIzaSyCNi3MDgo_wCF0fQzq2vDd4SbUqe0UNd-c',
  authDomain: 'tieu-lam-cn-2026.firebaseapp.com',
  databaseURL: 'https://tieu-lam-cn-2026-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'tieu-lam-cn-2026',
  storageBucket: 'tieu-lam-cn-2026.firebasestorage.app',
  messagingSenderId: '694000519305',
  appId: '1:694000519305:web:91fcabb91b2461531c1e58',
}

const app = initializeApp(firebaseConfig)
export const rtdb = getDatabase(app)
