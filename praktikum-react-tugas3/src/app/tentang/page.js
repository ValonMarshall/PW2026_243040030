// app/tentang/page.js — Halaman statis: tentang sistem (/tentang)
import Link from "next/link";
import JudulHalaman from "@/components/JudulHalaman";
import { situs } from "@/data/situs";

export const metadata = {
  title: "Tentang",
};

const infoSistem = [
  ["Kerangka kerja", "Next.js 16 (App Router)"],
  ["Rendering", "Server Component (bawaan)"],
  ["Komponen interaktif", "Navbar, Filter, Tombol Pantau, Jam"],
  ["Gaya", "Tailwind CSS 4"],
  ["Sumber data", "Berkas lokal data/karakter.js"],
];

export default function TentangPage() {
  return (
    <div className="space-y-8">
      <JudulHalaman kode="SEC.04 // Tentang" judul={`Tentang ${situs.nama}`}>
        {situs.nama} adalah terminal asisten digital yang memuat berkas operator
        dalam satu arsip dengan foto, faksi, profil, dan keterangan. Pada
        terminal ini, Anda dapat menelusuri profil dan data setiap operator yang
        terdaftar.
      </JudulHalaman>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="brk border border-line bg-deck p-6">
          <h2 className="kode text-signal-hi">Cara membaca arsip</h2>
          <ol className="mt-4 space-y-3 text-mute">
            {[
              "Buka Arsip Operator untuk melihat seluruh rekaman.",
              "Saring dengan tombol faksi atau ketik nama/peran di kolom cari.",
              "Klik kartu operator untuk membuka berkas lengkapnya.",
              "Tambahkan operator ke Daftar Pantau dari halaman detail.",
            ].map((teks, i) => (
              <li key={teks} className="flex gap-4">
                <span className="font-mono text-sm text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{teks}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="brk border border-line bg-deck p-6">
          <h2 className="kode text-signal-hi">Spesifikasi sistem</h2>
          <dl className="mt-4 divide-y divide-line">
            {infoSistem.map(([label, nilai]) => (
              <div key={label} className="flex justify-between gap-4 py-2.5">
                <dt className="kode">{label}</dt>
                <dd className="text-right text-frost">{nilai}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <Link href="/karakter" className="tombol">
        Jelajahi Arsip
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  );
}
