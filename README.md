# HarvestMoon POS

Aplikasi kasir retail sederhana dengan tema hijau lembut dan putih.

## Fitur
- Login demo
- Halaman kasir dengan keranjang, hitung kembalian, dan simpan transaksi
- CRUD produk dengan stok dan barcode
- Riwayat transaksi
- Semua data tersimpan di `localStorage`

## Akun demo
- Email: `admin@harvestmoon.com`
- Password: `harvestmoon123`

## Menjalankan aplikasi
1. `npm install`
2. `npm run dev`
3. Buka `http://localhost:3000`

## Integrasi Supabase (opsional)

1. Buat proyek di https://supabase.com dan catat `URL` dan `ANON KEY`.
2. Tambahkan ke file `.env.local` pada root proyek:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. Restart server dev jika sedang berjalan. Halaman login sekarang akan mencoba autentikasi lewat Supabase; jika tidak berhasil, akun demo masih dapat digunakan.
