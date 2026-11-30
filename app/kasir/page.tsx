'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import useRequireAuth from '../components/useRequireAuth';
import { loadStorage, saveStorage, saveStorageSafe } from '../../lib/storage';
import { DEFAULT_PRODUCTS } from '../../lib/constants';
import { CartItem, Product, Transaction, TransactionItem } from '../../lib/types';
import { formatPrice, makeId } from '../../lib/helpers';

export default function KasirPage() {
  const isAuthorized = useRequireAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paidAmount, setPaidAmount] = useState(0);
  const [paidAmountInput, setPaidAmountInput] = useState('0');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isAuthorized) return;

    const loadedProducts = loadStorage<Product[]>('harvestmoon-products', DEFAULT_PRODUCTS);
    // If storage exists but is an empty array, fall back to default demo products
    setProducts(loadedProducts && loadedProducts.length > 0 ? loadedProducts : DEFAULT_PRODUCTS);
  }, [isAuthorized]);

  useEffect(() => {
    if (products.length > 0) {
      saveStorage('harvestmoon-products', products);
    }
  }, [products]);

  const mountedRef = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (products.length > 0) {
      saveStorageSafe('harvestmoon-products', products);
    }
  }, [products]);

  const PPN_RATE = 0.1; // 10%

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.quantity * item.priceAtSale, 0),
    [cart],
  );

  const ppnAmount = useMemo(() => cartTotal * PPN_RATE, [cartTotal]);

  const totalWithPpn = useMemo(() => cartTotal + ppnAmount, [cartTotal, ppnAmount]);

  const effectivePaidAmount = paidAmountInput.trim() === '' ? 0 : Number(paidAmountInput);
  const change = Math.max(0, effectivePaidAmount - totalWithPpn);
  const canSave = cart.length > 0 && effectivePaidAmount >= totalWithPpn;

  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      setMessage('Stok produk habis.');
      return;
    }

    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...current,
        {
          productId: product.id,
          productName: product.name,
          quantity: 1,
          priceAtSale: product.price,
        },
      ];
    });
    setMessage('');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    if (quantity > product.stock) {
      setMessage('Jumlah melebihi stok yang tersedia.');
      return;
    }
    setCart((current) => current.map((item) => (item.productId === productId ? { ...item, quantity } : item)));
    setMessage('');
  };

  const removeCartItem = (productId: string) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
  };

  const handlePaidAmountBlur = () => {
    if (paidAmountInput.trim() === '') {
      setPaidAmountInput('0');
      setPaidAmount(0);
    }
  };

  const saveTransaction = () => {
    const normalizedPaidAmount = paidAmountInput.trim() === '' ? 0 : Number(paidAmountInput);
    if (cart.length === 0 || normalizedPaidAmount < totalWithPpn) {
      setMessage('Pastikan keranjang tidak kosong dan pembayaran cukup.');
      return;
    }

    const transactionItems: TransactionItem[] = cart.map((item) => ({
      id: makeId('trans-item'),
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      priceAtSale: item.priceAtSale,
    }));

    const transaction: Transaction = {
      id: makeId('trans'),
      total: totalWithPpn,
      paidAmount: normalizedPaidAmount,
      change: Math.max(0, normalizedPaidAmount - totalWithPpn),
      createdAt: new Date().toISOString(),
      items: transactionItems,
    };

    const storedTransactions = loadStorage<Transaction[]>('harvestmoon-transactions', []);
    saveStorage('harvestmoon-transactions', [transaction, ...storedTransactions]);

    setProducts((prev) =>
      prev.map((product) => {
        const cartItem = cart.find((item) => item.productId === product.id);
        if (!cartItem) return product;
        return { ...product, stock: Math.max(0, product.stock - cartItem.quantity) };
      }),
    );

    setCart([]);
    setPaidAmount(0);
    setPaidAmountInput('0');
    setMessage('Transaksi berhasil disimpan.');
  };

  if (!isAuthorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-harvest-50 text-slate-600">
        <p role="status" className="rounded-xl bg-white px-5 py-3 shadow-sm">Memeriksa sesi...</p>
      </main>
    );
  }

  return (
    <main className="page-enter min-h-screen bg-gradient-to-br from-white via-harvest-50 to-harvest-100 py-10 text-slate-900">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-3xl border-2 border-harvest-300 bg-gradient-to-r from-harvest-50 to-white p-6 shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-harvest-700">💳 Halaman Kasir</h1>
              <p className="mt-2 text-slate-700">Pilih produk, atur jumlah, lalu simpan transaksi untuk memperbarui stok barang.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <section className="rounded-3xl border-2 border-harvest-300 bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-harvest-700">📦 Daftar Produk</h2>
              <p className="text-sm text-slate-500">Klik tombol Tambah untuk memasukkan ke keranjang.</p>
            </div>
            <div className="space-y-3">
              {products.map((product) => (
                <div key={product.id} className="flex flex-col gap-3 rounded-3xl border-2 border-harvest-100 bg-gradient-to-br from-harvest-50 to-white p-4 shadow-md hover:shadow-lg transition-all duration-300 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-bold text-slate-900">{product.name}</p>
                    <p className="text-sm text-harvest-600 font-semibold">{formatPrice(product.price)}</p>
                    <p className="text-sm text-slate-500">Stok: <span className={product.stock === 0 ? 'text-red-600 font-bold' : 'text-harvest-700 font-bold'}>{product.stock}</span></p>
                    {product.barcode ? <p className="text-xs text-slate-400">Barcode: {product.barcode}</p> : null}
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className={`rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300 shadow-md ${
                      product.stock === 0
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-harvest-500 to-harvest-600 text-white hover:from-harvest-600 hover:to-harvest-700 hover:shadow-lg'
                    }`}
                  >
                    {product.stock === 0 ? '❌ Habis' : '✅ Tambah'}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border-2 border-harvest-300 bg-white p-6 shadow-lg">
            <h2 className="text-xl font-bold text-harvest-700">🛒 Keranjang</h2>
            <div className="mt-4 space-y-4">
              {cart.length === 0 ? (
                <div className="rounded-3xl border-2 border-dashed border-harvest-200 bg-harvest-50 p-6 text-slate-600 text-center font-semibold">
                  Keranjang kosong, pilih produk untuk memulai.
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.productId} className="cart-item-enter rounded-3xl border-2 border-harvest-100 bg-gradient-to-br from-harvest-50 to-white p-4 shadow-md hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-bold text-slate-900">{item.productName}</p>
                        <p className="text-sm text-harvest-600 font-semibold">{formatPrice(item.priceAtSale)}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                          disabled={item.quantity === 1}
                          className="rounded-2xl bg-red-500 px-3 py-2 text-sm text-white font-bold transition-all duration-200 hover:bg-red-600 hover:shadow-lg shadow-md disabled:bg-slate-300 disabled:cursor-not-allowed"
                        >
                          −
                        </button>
                        <span className="min-w-[2.5rem] text-center font-bold text-slate-900 text-lg">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                          className="rounded-2xl bg-harvest-500 px-3 py-2 text-sm text-white font-bold transition-all duration-200 hover:bg-harvest-600 hover:shadow-lg shadow-md"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeCartItem(item.productId)}
                          className="rounded-2xl bg-red-500 px-3 py-2 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-red-600 hover:shadow-lg ml-2"
                        >
                          🗑️ Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 rounded-3xl border-2 border-harvest-300 bg-gradient-to-br from-harvest-100 to-harvest-50 p-5 shadow-lg">
              <div className="flex items-center justify-between text-slate-900 mb-3">
                <span className="text-lg font-bold">💰 Subtotal</span>
                <span className="text-2xl font-bold text-harvest-700">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-900 mb-3">
                <span className="text-lg font-bold">🏛️ PPN (10%)</span>
                <span className="text-2xl font-bold text-blue-600">{formatPrice(ppnAmount)}</span>
              </div>
              <div className="mb-4 h-1 bg-gradient-to-r from-harvest-300 to-harvest-500 rounded-full"></div>
              <div className="flex items-center justify-between text-slate-900 mb-4">
                <span className="text-lg font-bold">📊 Total Transaksi</span>
                <span className="text-2xl font-bold text-red-600">{formatPrice(totalWithPpn)}</span>
              </div>
              <div className="mb-4">
                <label className="mb-2 block text-sm font-bold text-slate-700">Jumlah Bayar (💵)</label>
                <input
                  type="number"
                  min={0}
                  value={paidAmountInput}
                  onChange={(e) => {
                    setPaidAmountInput(e.target.value);
                    if (e.target.value !== '') {
                      setPaidAmount(Number(e.target.value));
                    }
                  }}
                  onBlur={handlePaidAmountBlur}
                  className="w-full rounded-2xl border-2 border-harvest-300 bg-white px-4 py-3 text-right text-lg font-bold text-slate-900 outline-none focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 shadow-md"
                />
              </div>
              <div className="flex items-center justify-between text-slate-900 mb-4">
                <span className="text-lg font-bold">🔄 Kembalian</span>
                <span className="text-2xl font-bold text-green-600">{formatPrice(change)}</span>
              </div>
              <button
                onClick={saveTransaction}
                disabled={!canSave}
                className={`w-full rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300 shadow-md ${
                  canSave
                    ? 'bg-gradient-to-r from-green-500 to-harvest-500 text-white hover:from-green-600 hover:to-harvest-600 hover:shadow-lg'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                ✅ Simpan Transaksi
              </button>
              {message ? <p className="mt-4 text-sm font-bold text-harvest-700 bg-harvest-100 px-4 py-2 rounded-2xl">{message}</p> : null}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
