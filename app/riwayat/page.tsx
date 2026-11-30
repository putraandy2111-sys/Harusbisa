'use client';

import { useEffect, useState } from 'react';
import { loadStorage } from '../../lib/storage';
import { Transaction } from '../../lib/types';
import Navbar from '../components/Navbar';
import useRequireAuth from '../components/useRequireAuth';
import { formatDateTime, formatPrice } from '../../lib/helpers';

export default function RiwayatPage() {
  const isAuthorized = useRequireAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!isAuthorized) return;

    const loaded = loadStorage<Transaction[]>('harvestmoon-transactions', []);
    setTransactions(loaded);
  }, [isAuthorized]);

  if (!isAuthorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-harvest-50 text-slate-600">
        <p role="status" className="rounded-xl bg-white px-5 py-3 shadow-sm">Memeriksa sesi...</p>
      </main>
    );
  }

  return (
    <main className="page-enter min-h-screen bg-gradient-to-br from-white via-harvest-50 to-harvest-100 text-slate-900">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border-2 border-harvest-300 bg-gradient-to-r from-harvest-50 to-white p-6 shadow-lg">
          <h1 className="text-3xl font-bold text-harvest-700">📊 Riwayat Transaksi</h1>
          <p className="mt-2 text-slate-700">Lihat detail transaksi yang sudah disimpan sebelumnya beserta item dan kembaliannya.</p>
        </div>

        <div className="mt-6 space-y-4">
          {transactions.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-harvest-300 bg-harvest-50 p-8 text-slate-600 text-center font-semibold">
              ✨ Belum ada transaksi. Silakan lakukan transaksi pada halaman kasir untuk melihatnya di sini.
            </div>
          ) : (
            transactions.map((transaction) => (
              <div key={transaction.id} className="rounded-3xl border-2 border-harvest-300 bg-white p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <p className="text-2xl font-bold text-harvest-700">💰 {formatPrice(transaction.total)}</p>
                    <p className="text-sm text-slate-500">📅 {formatDateTime(transaction.createdAt)}</p>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-harvest-100 to-harvest-50 border-2 border-harvest-300 px-4 py-3 text-sm font-bold text-harvest-700 shadow-md">
                    💵 Bayar {formatPrice(transaction.paidAmount)}
                  </div>
                </div>
                <div className="h-1 bg-gradient-to-r from-harvest-200 to-harvest-400 rounded-full mb-4"></div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-3xl bg-gradient-to-br from-green-50 to-harvest-50 border-2 border-green-200 p-4 shadow-md">
                    <p className="text-sm font-bold text-slate-500">🔄 Kembalian</p>
                    <p className="mt-2 text-2xl font-bold text-green-600">{formatPrice(transaction.change)}</p>
                  </div>
                  <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-harvest-50 border-2 border-blue-200 p-4 shadow-md sm:col-span-2">
                    <p className="text-sm font-bold text-slate-500">📦 Item yang Dibeli</p>
                    <div className="mt-3 space-y-2">
                      {transaction.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm border-2 border-blue-100">
                          <div>
                            <p className="font-bold text-slate-900">{item.productName}</p>
                            <p className="text-sm text-slate-500">Qty <span className="font-bold text-blue-600">{item.quantity}</span></p>
                          </div>
                          <p className="text-sm font-bold text-slate-900">{formatPrice(item.priceAtSale)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
