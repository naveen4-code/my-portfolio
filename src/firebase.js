import { initializeApp } from 'firebase/app'
import { getFirestore, doc } from 'firebase/firestore'

const e = import.meta.env
export const ready = !!e.VITE_FIREBASE_API_KEY
export const app = ready ? initializeApp({ apiKey: e.VITE_FIREBASE_API_KEY, authDomain: e.VITE_FIREBASE_AUTH_DOMAIN, projectId: e.VITE_FIREBASE_PROJECT_ID, appId: e.VITE_FIREBASE_APP_ID }) : null
export const contentDoc = ready ? doc(getFirestore(app), 'site', 'content') : null
