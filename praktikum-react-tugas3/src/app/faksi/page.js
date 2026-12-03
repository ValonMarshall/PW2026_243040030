// app/faksi/page.js — Halaman statis: daftar faksi dan anggotanya (/faksi)
import Link from "next/link";
import GambarKarakter from "@/components/GambarKarakter";
import JudulHalaman from "@/components/JudulHalaman";
import { daftarFaksi } from "@/lib/karakter";
import { formatNomor } from "@/lib/format";

export const metadata = {
  title: "Faksi",
};

export default function FaksiPage() {
  const faksi = daftarFaksi();

  return (
    <div className="space-y-8">
      <JudulHalaman kode="SEC.03 // Faksi" judul="Faksi Operator">
        Daftar faksi dibentuk otomatis dari data Operator. Klik salah satu
        Operator untuk membuka berkasnya.
      </JudulHalaman>

      <div className="grid gap-6 lg:grid-cols-2">
        {faksi.map((f, i) => (
          <section
            key={f.slug}
            id={f.slug}
            className="brk scroll-mt-28 border border-line bg-deck p-5 sm:p-6"
          >
            <header className="flex items-start justify-between gap-4">
              <div>
                <p className="kode">FKS-{formatNomor(i + 1, 2)}</p>
                <h2 className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide">
                  {f.nama}
                </h2>
              </div>
              <p className="text-right">
                <span className="block font-display text-4xl font-bold leading-none text-signal">
                  {formatNomor(f.anggota.length, 2)}
                </span>
                <span className="kode">anggota</span>
              </p>
            </header>

            <p className="mt-4 max-w-prose text-mute">{f.deskripsi}</p>

            <ul className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5 sm:grid-cols-4">
              {f.anggota.map((k) => (
                <li key={k.id}>
                  <Link href={`/karakter/${k.id}`} className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden border border-line bg-void transition-colors group-hover:border-signal">
                      <GambarKarakter
                        src={k.gambar}
                        alt={`Potret ${k.nama}`}
                        sizes="(min-width: 1024px) 12vw, 25vw"
                        className="transition duration-300 group-hover:brightness-110"
                      />
                    </div>
                    <p className="mt-1.5 line-clamp-2 font-display text-xs leading-tight font-medium uppercase tracking-wide text-mute transition-colors group-hover:text-signal-hi">
                      {k.nama}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
