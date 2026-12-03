import { getAuth } from 'firebase/auth'
import { collection, doc, getDocFromServer, getDocsFromServer, getFirestore, limit, orderBy, query, serverTimestamp, setDoc } from 'firebase/firestore'
import { firebaseApp } from './firebase.js'

export const auth = getAuth(firebaseApp)
const db = getFirestore(firebaseApp)

function ordersFor(userId) {
  return collection(db, 'users', userId, 'orders')
}

export function newOrderReference(userId) {
  return doc(ordersFor(userId))
}

export async function saveOrder(reference, order, retrying = false) {
  if (retrying) {
    const existing = await getDocFromServer(reference)
    if (existing.exists()) return existing.data()
  }
  const data = { ...order, id: `QG-${reference.id}`, ts: serverTimestamp(), status: 'received' }
  await setDoc(reference, data)
  return data
}

export async function getOrder(userId, number) {
  if (!/^QG-[A-Za-z0-9]{20}$/.test(number)) return null
  const snapshot = await getDocFromServer(doc(ordersFor(userId), number.slice(3)))
  return snapshot.exists() ? snapshot.data() : null
}

export async function getOrders(userId) {
  const snapshot = await getDocsFromServer(query(ordersFor(userId), orderBy('ts', 'desc'), limit(100)))
  return snapshot.docs.map((entry) => entry.data())
}
