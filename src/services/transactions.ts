import { db } from '../firebase';
import {
  addDoc,
  collection,
  serverTimestamp,
  query,
  where,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';

export type Transaction = {
  id?: string;
  uid: string;
  amount: number;
  currency: string; // e.g., 'USD'
  type: 'buy' | 'sell' | 'transfer' | 'other';
  note?: string;
  createdAt?: Timestamp;
};

const transactionsCol = collection(db, 'transactions');

export async function addTransaction(t: Omit<Transaction, 'id' | 'createdAt'>) {
  return addDoc(transactionsCol, {
    ...t,
    createdAt: serverTimestamp(),
  });
}

export function subscribeToUserTransactions(
  uid: string,
  cb: (items: Transaction[]) => void,
  onError?: (err: any) => void
) {
  const q = query(transactionsCol, where('uid', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items: Transaction[] = [];
      snap.forEach((doc) => {
        const data = doc.data() as any;
        items.push({ id: doc.id, ...data });
      });
      items.sort((a, b) => {
        const as = a.createdAt?.seconds || 0;
        const bs = b.createdAt?.seconds || 0;
        return bs - as; // desc
      });
      cb(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}
