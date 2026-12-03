// app/karakter/page.js — Arsip Karakter (/karakter)
import FilterKarakter from '@/components/FilterKarakter';
import JudulHalaman from '@/components/JudulHalaman';
import { semuaKarakter, daftarFaksi, ringkasKarakter } from '@/lib/karakter';

export const metadata = {
  title: 'Arsip Karakter',
};

export default function ArsipKarakterPage() {
  // Kirim ke Client Component hanya data yang dibutuhkan kartu.
  const data = semuaKarakter.map(ringkasKarakter);
  const namaFaksi = daftarFaksi().map((f) => f.nama);

  return (
    <div className="space-y-8">
      <JudulHalaman kode="SEC.02 // Arsip" judul="Arsip Karakter">
        Pilih salah satu karakter di bawah untuk melihat potret, faksi, dan
        catatan lengkapnya. Saring berdasarkan faksi atau cari dengan kata
        kunci.
      </JudulHalaman>

      <FilterKarakter daftar={data} faksi={namaFaksi} />
    </div>
  );
}
