import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyBBM-7ty3WfuJpFl-QkK710-WaxLoNhKEg',
  authDomain: 'quick-go-dae41.firebaseapp.com',
  projectId: 'quick-go-dae41',
  storageBucket: 'quick-go-dae41.firebasestorage.app',
  messagingSenderId: '365203210128',
  appId: '1:365203210128:web:6a5524c9de141168a87d15',
}

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(firebaseApp)
