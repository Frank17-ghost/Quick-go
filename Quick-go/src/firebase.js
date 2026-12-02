import { getApps, initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: 'quick-go-6f1a5.firebaseapp.com',
  projectId: 'quick-go-6f1a5',
  storageBucket: 'quick-go-6f1a5.firebasestorage.app',
  messagingSenderId: '886705063407',
  appId: '1:886705063407:web:283808c219bf5fe363621a',
}

if (!firebaseConfig.apiKey) {
  console.warn('Firebase is missing its apiKey environment variable; Firebase services will not be available.')
}

export const firebaseApp = getApps().find((app) => app.name === '[DEFAULT]') ?? initializeApp(firebaseConfig)
