// app/not-found.js — halaman 404 (rute tidak ada, atau id karakter tidak ditemukan)
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="brk arsir relative mx-auto max-w-2xl border border-line-hi bg-deck p-3 sm:p-4">
      <div className="bg-deck p-6 sm:p-10">
        <p className="kode text-signal-hi">
          ERR_404 // rekaman_tidak_ditemukan
        </p>
        <p className="mt-4 font-display text-8xl font-bold leading-none text-signal">
          404
        </p>
        <h1 className="mt-5 font-display text-2xl font-semibold uppercase tracking-wide">
          Rekaman atau Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 max-w-md text-mute">
          Alamat yang Anda buka tidak tersedia, atau karakter yang dicari tidak
          ada di arsip. Periksa kembali id pada alamat tersebut.
        </p>
        <p className="mt-5 font-mono text-sm text-mute">
          &gt; kembali_ke_arsip<span className="kedip text-signal">_</span>
        </p>
        <Link href="/karakter" className="tombol mt-6">
          Kembali ke Arsip
        </Link>
      </div>
    </div>
  );
}
