'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { loadStorage, saveStorage, saveStorageSafe } from '../../lib/storage';
import { DEFAULT_PRODUCTS } from '../../lib/constants';
import { Product } from '../../lib/types';
import Navbar from '../components/Navbar';
import useRequireAuth from '../components/useRequireAuth';
import { makeId, formatPrice } from '../../lib/helpers';

const initialProduct: Omit<Product, 'createdAt'> = {
  id: '',
  name: '',
  price: 0,
  stock: 0,
  barcode: '',
};

export default function ProductsPage() {
  const isAuthorized = useRequireAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Omit<Product, 'createdAt'>>(initialProduct);
  const [priceInput, setPriceInput] = useState(initialProduct.price.toString());
  const [stockInput, setStockInput] = useState(initialProduct.stock.toString());
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthorized) return;

    const loaded = loadStorage<Product[]>('harvestmoon-products', DEFAULT_PRODUCTS);
    setProducts(loaded);
  }, [isAuthorized]);



  const mountedRef = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    saveStorageSafe('harvestmoon-products', products);
  }, [products]);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));
  }, [products, search]);

  const handleChange = (field: keyof typeof initialProduct, value: string | number) => {
    setProductForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNumberInputBlur = (field: 'price' | 'stock', value: string, setter: React.Dispatch<React.SetStateAction<string>>) => {
    if (value.trim() === '') {
      setter('0');
      handleChange(field, 0);
    }
  };

  const handleSave = () => {
    if (!productForm.name.trim()) {
      setError('Nama produk wajib diisi.');
      return;
    }

    const normalizedPrice = priceInput.trim() === '' ? 0 : Number(priceInput);
    const normalizedStock = stockInput.trim() === '' ? 0 : Number(stockInput);
    const trimmedName = productForm.name.trim();
    const payload: Product = {
      ...productForm,
      price: normalizedPrice,
      stock: normalizedStock,
      id: editing ? editing.id : makeId('product'),
      createdAt: editing ? editing.createdAt : new Date().toISOString(),
    };

    setProducts((prev) => {
      if (editing) {
        return prev.map((item) => (item.id === editing.id ? payload : item));
      }
      return [payload, ...prev];
    });

    setProductForm(initialProduct);
    setPriceInput(initialProduct.price.toString());
    setStockInput(initialProduct.stock.toString());
    setEditing(null);
    setError('');
  };

  const handleEdit = (product: Product) => {
    setEditing(product);
    setProductForm({
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      barcode: product.barcode ?? '',
    });
    setPriceInput(product.price.toString());
    setStockInput(product.stock.toString());
    setError('');
  };

  const handleDelete = (id: string) => {
    if (!confirm('Hapus produk ini?')) return;
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const handleReset = () => {
    if (!confirm('Reset semua produk ke data awal?')) return;
    setProducts(DEFAULT_PRODUCTS);
    setSearch('');
    setEditing(null);
    setProductForm(initialProduct);
    setPriceInput(initialProduct.price.toString());
    setStockInput(initialProduct.stock.toString());
  };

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
        <div className="mb-6 rounded-3xl border-2 border-harvest-300 bg-gradient-to-r from-harvest-50 to-white p-6 shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-harvest-700">📦 Kelola Produk</h1>
              <p className="mt-2 text-slate-700">Tambah, edit, hapus produk, dan atur stok barang Anda dengan mudah.</p>
            </div>
            <button onClick={handleReset} className="rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-lg shadow-md">
              🔄 Reset Produk Demo
            </button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-3xl border-2 border-harvest-300 bg-white p-6 shadow-lg">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-harvest-700">📋 Daftar Produk</h2>
              <input
                type="text"
                placeholder="Cari produk..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border-2 border-harvest-200 bg-harvest-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 sm:w-auto shadow-md"
              />
            </div>
            <div className="space-y-4">
              {visibleProducts.length === 0 ? (
                <p className="rounded-3xl border-2 border-dashed border-harvest-200 bg-harvest-50 p-6 text-slate-600 text-center font-semibold">Tidak ada produk yang ditemukan.</p>
              ) : (
                visibleProducts.map((product) => (
                  <div key={product.id} className="rounded-3xl border-2 border-harvest-100 bg-gradient-to-br from-harvest-50 to-white p-4 shadow-md hover:shadow-lg transition-all duration-300 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="font-bold text-slate-900">{product.name}</p>
                      <p className="mt-1 text-sm font-bold text-harvest-600">💰 {formatPrice(product.price)}</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">📦 Stok: <span className={product.stock === 0 ? 'text-red-600' : 'text-harvest-700'}>{product.stock}</span></p>
                      <p className="mt-1 text-xs text-slate-400">Barcode: {product.barcode || '−'} </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
                      <button onClick={() => handleEdit(product)} className="rounded-2xl bg-blue-500 px-4 py-2 text-sm font-bold text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-lg shadow-md">✏️ Edit</button>
                      <button onClick={() => handleDelete(product.id)} className="rounded-2xl bg-red-500 px-4 py-2 text-sm font-bold text-white transition-all duration-200 hover:bg-red-600 hover:shadow-lg shadow-md">🗑️ Hapus</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-3xl border-2 border-harvest-300 bg-white p-6 shadow-lg">
            <h2 className="text-xl font-bold text-harvest-700">📝 Form Produk</h2>
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Nama Produk</label>
                <input
                  value={productForm.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full rounded-2xl border-2 border-harvest-200 bg-harvest-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 shadow-md"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Harga (💰)</label>
                <input
                  type="number"
                  value={priceInput}
                  onChange={(e) => {
                    setPriceInput(e.target.value);
                    if (e.target.value !== '') {
                      handleChange('price', Number(e.target.value));
                    }
                  }}
                  onBlur={(e) => handleNumberInputBlur('price', e.target.value, setPriceInput)}
                  className="w-full rounded-2xl border-2 border-harvest-200 bg-harvest-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 shadow-md"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Stok (📦)</label>
                <input
                  type="number"
                  value={stockInput}
                  onChange={(e) => {
                    setStockInput(e.target.value);
                    if (e.target.value !== '') {
                      handleChange('stock', Number(e.target.value));
                    }
                  }}
                  onBlur={(e) => handleNumberInputBlur('stock', e.target.value, setStockInput)}
                  className="w-full rounded-2xl border-2 border-harvest-200 bg-harvest-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 shadow-md"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">Barcode (📍)</label>
                <input
                  value={productForm.barcode}
                  onChange={(e) => handleChange('barcode', e.target.value)}
                  className="w-full rounded-2xl border-2 border-harvest-200 bg-harvest-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 shadow-md"
                />
              </div>
              {error ? <p className="text-sm font-bold text-red-600 bg-red-100 px-4 py-2 rounded-2xl">{error}</p> : null}
              <button onClick={handleSave} className="w-full rounded-2xl bg-gradient-to-r from-harvest-500 to-harvest-600 px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:from-harvest-600 hover:to-harvest-700 hover:shadow-lg shadow-md">
                {editing ? '💾 Perbarui Produk' : '✨ Tambah Produk'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
