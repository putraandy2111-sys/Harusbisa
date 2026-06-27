import Link from 'next/link';

const menu = [
  { href: '/kasir', label: 'Kasir', icon: '💳' },
  { href: '/products', label: 'Produk', icon: '📦' },
  { href: '/riwayat', label: 'Riwayat', icon: '📊' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-harvest-50 to-harvest-100 text-slate-900 pt-10 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border-2 border-harvest-300 bg-gradient-to-br from-harvest-50 to-white p-8 shadow-2xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-4 text-harvest-700">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-harvest-100 to-harvest-200 shadow-lg">
                  <span className="text-4xl drop-shadow-lg">🌾</span>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-harvest-600 font-bold">HarvestMoon</p>
                  <h1 className="mt-2 text-4xl font-bold tracking-tight text-harvest-800">POS Kasir Sederhana</h1>
                </div>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-700">
                Aplikasi kasir retail minimalis untuk toko kecil dengan warna hijau lembut dan putih. Kelola produk, proses transaksi, dan lihat riwayat penjualan dalam satu platform.
              </p>
            </div>
            <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-auto">
              {menu.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-2xl bg-gradient-to-br from-harvest-400 to-harvest-500 px-5 py-4 text-center text-sm font-bold text-white shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:from-harvest-500 hover:to-harvest-600">
                  <span className="text-lg">{item.icon}</span> {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-5 rounded-3xl bg-white p-8 shadow-lg sm:grid-cols-2">
            <div className="rounded-3xl border-2 border-harvest-100 bg-gradient-to-br from-harvest-50 to-white p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <h2 className="text-2xl font-bold text-harvest-700">🚀 Mudah Digunakan</h2>
              <p className="mt-3 text-slate-700">Navigasi cepat, tampilan bersih, dan fokus ke alur kasir sehingga transaksi dapat berjalan lancar tanpa hambatan.</p>
            </div>
            <div className="rounded-3xl border-2 border-harvest-100 bg-gradient-to-br from-harvest-50 to-white p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <h2 className="text-2xl font-bold text-harvest-700">📈 Produk, Stok & Riwayat</h2>
              <p className="mt-3 text-slate-700">Kelola produk dan stok, simpan transaksi otomatis, lalu lihat riwayat penjualan kapan saja dengan detail lengkap.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
