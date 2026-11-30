'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SESSION_KEY } from '../../lib/constants';

export default function Navbar() {
  const [isLogged, setIsLogged] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsLogged(window.localStorage.getItem(SESSION_KEY) === 'active');
  }, []);

  const handleLogout = () => {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(SESSION_KEY);
    setIsLogged(false);
    router.push('/login');
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-harvest-300 bg-gradient-to-r from-harvest-600 to-harvest-500 shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 text-white hover:opacity-90 transition-opacity">
          <span className="text-3xl drop-shadow-lg">🌾</span>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] font-bold text-white">HarvestMoon</p>
            <p className="text-xs text-harvest-50">POS Kasir Retail</p>
          </div>
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm sm:gap-3">
          {isLogged ? (
            <>
              <Link
                href="/kasir"
                className={`rounded-xl px-4 py-2 font-semibold transition-all duration-200 ${
                  isActive('/kasir') ? 'bg-white text-harvest-600 shadow-sm' : 'bg-harvest-500 text-white hover:bg-white hover:text-harvest-600 shadow-sm'
                }`}
              >
                Kasir
              </Link>
              <Link
                href="/products"
                className={`rounded-xl px-4 py-2 font-semibold transition-all duration-200 ${
                  isActive('/products') ? 'bg-white text-harvest-600 shadow-sm' : 'bg-harvest-500 text-white hover:bg-white hover:text-harvest-600 shadow-sm'
                }`}
              >
                Produk
              </Link>
              <Link
                href="/riwayat"
                className={`rounded-xl px-4 py-2 font-semibold transition-all duration-200 ${
                  isActive('/riwayat') ? 'bg-white text-harvest-600 shadow-sm' : 'bg-harvest-500 text-white hover:bg-white hover:text-harvest-600 shadow-sm'
                }`}
              >
                Riwayat
              </Link>
            </>
          ) : null}
          {isLogged ? (
            <button onClick={handleLogout} className="rounded-xl bg-red-500 px-4 py-2 text-white font-semibold transition-all duration-200 hover:bg-red-600 hover:shadow-md shadow-sm">Keluar</button>
          ) : (
            <Link href="/login" className="rounded-xl bg-white px-4 py-2 text-harvest-600 font-semibold transition-all duration-200 hover:bg-harvest-50 hover:shadow-md shadow-sm">Masuk</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

