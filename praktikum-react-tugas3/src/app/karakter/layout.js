// app/karakter/layout.js — Nested Layout
// Pita "protokol akses" ini hanya muncul di /karakter dan /karakter/[id].
import { semuaKarakter } from '@/lib/karakter';
import { formatNomor } from '@/lib/format';

export default function KarakterLayout({ children }) {
  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 border-y border-line bg-deck-hi/70 px-4 py-2.5">
        <span className="kode text-signal-hi">// Protokol akses</span>
        <span className="text-sm text-mute">
          Rekaman bersifat baca-saja. Pilih karakter untuk membuka berkas
          lengkapnya.
        </span>
        <span className="kode sm:ml-auto">
          Total rekaman: {formatNomor(semuaKarakter.length, 2)}
        </span>
      </div>

      {children}
    </section>
  );
}
