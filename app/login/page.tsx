"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DEMO_USER, SESSION_KEY } from '../../lib/constants';
import Navbar from '../components/Navbar';
import supabase from '../../lib/supabaseClient';

function getRedirectPath() {
  const requestedPath = new URLSearchParams(window.location.search).get('next');
  if (requestedPath === '/kasir' || requestedPath === '/products' || requestedPath === '/riwayat') {
    return requestedPath;
  }
  return '/kasir';
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.localStorage.getItem(SESSION_KEY) === 'active') {
      router.replace(getRedirectPath());
    }
  }, [router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('Menghubungkan ke server...');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        // fallback to demo user if credentials match
        if (email.trim() === DEMO_USER.email && password === DEMO_USER.password) {
          window.localStorage.setItem(SESSION_KEY, 'active');
          setMessage('Login demo berhasil. Mengarahkan ke halaman tujuan...');
          setTimeout(() => router.push(getRedirectPath()), 300);
          return;
        }

        setMessage('Gagal masuk: ' + error.message + '. Gunakan akun demo jika perlu.');
        return;
      }

      // on success
      window.localStorage.setItem(SESSION_KEY, 'active');
      setMessage('Login berhasil. Mengarahkan ke halaman tujuan...');
      setTimeout(() => router.push(getRedirectPath()), 300);
    } catch (err: any) {
      setMessage('Terjadi kesalahan saat login. Gunakan akun demo.');
    }
  };

  return (
    <main className="page-enter min-h-screen bg-gradient-to-br from-harvest-50 via-white to-harvest-100 text-slate-900">
      <Navbar />
      <div className="mx-auto flex min-h-[calc(100vh-88px)] max-w-lg items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full rounded-2xl border border-harvest-200 bg-white p-8 shadow-xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-harvest-700">🌾 HarvestMoon</h1>
            <p className="mt-2 text-sm text-slate-500">Login untuk melanjutkan</p>
          </div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Masuk ke Akun Anda</h2>
            <p className="mt-2 text-slate-600">Gunakan akun demo untuk memeriksa semua fitur kasir, produk, dan riwayat transaksi.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">📧 Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-2xl border-2 border-harvest-200 bg-harvest-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 shadow-md"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">🔐 Kata Sandi</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-2xl border-2 border-harvest-200 bg-harvest-50 px-4 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-harvest-500 focus:ring-2 focus:ring-harvest-200 shadow-md"
              />
            </div>
            <button className="w-full rounded-2xl bg-gradient-to-r from-harvest-500 to-harvest-600 px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:from-harvest-600 hover:to-harvest-700 hover:shadow-lg shadow-md">
              ✅ Masuk
            </button>
          </form>
          <div className="mt-8 rounded-3xl bg-gradient-to-br from-harvest-50 to-white border-2 border-harvest-200 p-6 text-sm text-slate-700 shadow-md">
            <p className="font-bold text-harvest-700 mb-3">📝 Akun Demo:</p>
            <div className="space-y-2">
              <p>
                <span className="font-bold text-slate-900">Email:</span>{' '}
                <span className="font-mono bg-slate-100 px-2 py-1 rounded text-harvest-700">{DEMO_USER.email}</span>
              </p>
              <p>
                <span className="font-bold text-slate-900">Password:</span>{' '}
                <span className="font-mono bg-slate-100 px-2 py-1 rounded text-harvest-700">{DEMO_USER.password}</span>
              </p>
            </div>
          </div>
          {message ? (
            <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300 ${
              message.includes('berhasil')
                ? 'bg-green-100 text-green-700'
                : 'bg-harvest-100 text-harvest-700'
            }`}>{message}</p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
