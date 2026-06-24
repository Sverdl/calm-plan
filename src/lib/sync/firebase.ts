import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  getFirestore,
  type Firestore,
  connectFirestoreEmulator,
} from 'firebase/firestore'

let app: FirebaseApp | null = null
let db: Firestore | null = null

export function getFirebaseApp(): FirebaseApp | null {
  if (app) return app

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY
  if (!apiKey || apiKey === 'your-api-key') {
    // Firebase не настроен — работаем только локально
    return null
  }

  const config = {
    apiKey,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  }

  app = initializeApp(config)
  return app
}

export function getFirestoreDB(): Firestore | null {
  if (db) return db

  const firebaseApp = getFirebaseApp()
  if (!firebaseApp) return null

  db = getFirestore(firebaseApp)

  // Используй эмулятор в режиме разработки
  if (process.env.NODE_ENV === 'development') {
    try {
      connectFirestoreEmulator(db, 'localhost', 8080)
    } catch {
      // эмулятор может не быть запущен
    }
  }

  return db
}
