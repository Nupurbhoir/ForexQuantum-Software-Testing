import React, { useEffect, useMemo, useState } from 'react';
import { addTransaction, subscribeToUserTransactions, Transaction } from '../services/transactions';
import { useAuth } from '../auth/AuthContext';

const CURRENCIES = ['USD', 'EUR', 'INR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY'];
const TYPES: Transaction['type'][] = ['buy', 'sell', 'transfer', 'other'];

export default function TransactionHistory() {
  const { user } = useAuth();
  const [items, setItems] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [type, setType] = useState<Transaction['type']>('buy');
  const [note, setNote] = useState('');
  const signedIn = useMemo(() => Boolean(user?.uid), [user]);

  useEffect(() => {
    if (!user?.uid) {
      setItems([]);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    const unsub = subscribeToUserTransactions(
      user.uid,
      (data) => {
        setItems(data);
        setLoading(false);
        setError(null);
      },
      (err) => {
        // Common case: index needed or permission denied
        let msg = 'Failed to load transactions.';
        const raw = String(err?.message || '');
        const match = raw.match(/https?:\/\/[^\s)]+/);
        if (raw.includes('FAILED_PRECONDITION')) {
          msg = 'An index is required for this query. Open the generated index link to create it, then retry.';
        } else if (raw.includes('PERMISSION_DENIED')) {
          msg = 'Permission denied. Check your Firestore security rules for the transactions collection.';
        }
        if (match) {
          msg += `\n\nIndex link: ${match[0]}`;
        }
        setError(msg);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [user?.uid]);

  const onAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return;
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) return;
    setSubmitting(true);
    try {
      await addTransaction({ uid: user.uid, amount: amt, currency, type, note: note.trim() || undefined });
      setAmount('');
      setNote('');
      setError(null);
    } catch (err: any) {
      let msg = 'Failed to add transaction.';
      const raw = String(err?.message || '');
      if (raw.includes('PERMISSION_DENIED')) msg = 'Permission denied when adding. Check Firestore rules.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (!signedIn) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-600">
        Sign in to save and view your transaction history.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Transaction History</h2>

      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 whitespace-pre-wrap">
          {error}
        </div>
      )}

      <form onSubmit={onAdd} className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-[#0071eb] focus:outline-none"
          required
        />
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-[#0071eb] focus:outline-none"
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as Transaction['type'])}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-[#0071eb] focus:outline-none"
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note (optional)"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-[#0071eb] focus:outline-none"
        />
        <button
          type="submit"
          disabled={submitting}
          className={`w-full rounded-md bg-gradient-to-r from-[#0071eb] to-[#0631a7] px-4 py-2 text-white font-medium shadow-sm ${submitting ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-90'}`}
        >
          {submitting ? 'Adding…' : 'Add Transaction'}
        </button>
      </form>

      {loading ? (
        <div className="text-sm text-gray-500">Loading…</div>
      ) : items.length === 0 ? (
        <div className="text-sm text-gray-500">No transactions yet. Add your first above.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="py-2 pr-4">Date</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Amount</th>
                <th className="py-2 pr-4">Currency</th>
                <th className="py-2 pr-4">Note</th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.id} className="border-b last:border-0">
                  <td className="py-2 pr-4 text-gray-700">{t.createdAt ? new Date(t.createdAt.seconds * 1000).toLocaleString() : '-'}</td>
                  <td className="py-2 pr-4 capitalize">{t.type}</td>
                  <td className="py-2 pr-4">{t.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="py-2 pr-4">{t.currency}</td>
                  <td className="py-2 pr-4 text-gray-600">{t.note || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
