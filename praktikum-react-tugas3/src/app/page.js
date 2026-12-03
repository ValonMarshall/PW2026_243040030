// app/page.js — Beranda (/)
import Link from "next/link";
import GambarKarakter from "@/components/GambarKarakter";
import KartuKarakter from "@/components/KartuKarakter";
import { situs } from "@/data/situs";
import { semuaKarakter, daftarFaksi } from "@/lib/karakter";
import { formatNomor } from "@/lib/format";

export default function BerandaPage() {
  const faksi = daftarFaksi();

  // Karakter di hero: yang bertanda `sorotan: true`, atau yang pertama.
  const unggulan = semuaKarakter.find((k) => k.sorotan) ?? semuaKarakter[0];
  const nomorUnggulan = semuaKarakter.indexOf(unggulan) + 1;

  // Baris "rekaman pilihan": 4 karakter pertama selain yang ada di hero.
  const pilihan = semuaKarakter.filter((k) => k !== unggulan).slice(0, 4);

  return (
    <div className="space-y-14">
      {/* ---------- Hero ---------- */}
      <section className="grid items-center gap-10 md:grid-cols-12">
        <div className="space-y-7 md:col-span-7">
          <p className="kode flex items-center gap-2.5 text-signal-hi">
            <span className="kedip size-1.5 bg-signal" aria-hidden="true" />
            Sesi aktif // Autentikasi: {situs.sapaan}
          </p>

          <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Arsip
            <br />
            <span className="text-signal">Operator</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-mute sm:text-lg">
            Selamat datang,{" "}
            <strong className="font-medium text-frost">{situs.sapaan}</strong>.
            Anda berada di PRTS, segmen sistem arsip operator. Di sini Anda
            dapat menelusuri seluruh rekaman personel. Selamat berjelajah.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/karakter" className="tombol">
              Buka Arsip
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link href="/tentang" className="tombol-garis">
              Info Sistem
            </Link>
          </div>

          <dl className="grid max-w-lg grid-cols-3 border-y border-line">
            {[
              ["Rekaman", formatNomor(semuaKarakter.length, 2)],
              ["Faksi", formatNomor(faksi.length, 2)],
              ["Status", "Online"],
            ].map(([label, nilai], i) => (
              <div
                key={label}
                className={`py-3 ${i > 0 ? "border-l border-line pl-4" : "pr-4"}`}
              >
                <dt className="kode">{label}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-frost">
                  {nilai}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Link
          href={`/karakter/${unggulan.id}`}
          className="group relative mx-auto block w-full max-w-sm md:col-span-5 md:max-w-none"
          aria-label={`Buka berkas ${unggulan.nama}`}
        >
          <p className="kode mb-2 flex justify-between">
            <span>Rekaman terpilih</span>
            <span className="text-signal-hi">
              No.{formatNomor(nomorUnggulan)}
            </span>
          </p>
          <div className="brk pindai relative aspect-3/4 overflow-hidden border border-line-hi bg-deck">
            <GambarKarakter
              src={unggulan.gambar}
              alt={`Potret ${unggulan.nama}`}
              sizes="(min-width: 768px) 40vw, 90vw"
              loading="eager"
              className="transition duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-void/85 px-4 py-3">
              <p className="kode text-signal-hi">{unggulan.faksi}</p>
              <p className="font-display text-xl font-semibold uppercase tracking-wide">
                {unggulan.nama}
              </p>
            </div>
          </div>
          <div className="penggaris mt-3" aria-hidden="true" />
        </Link>
      </section>

      {/* ---------- Rekaman pilihan ---------- */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="whitespace-nowrap font-display text-lg font-semibold uppercase tracking-[0.12em] sm:text-xl">
            Rekaman Pilihan
          </h2>
          <span
            className="hidden h-px flex-1 bg-line sm:block"
            aria-hidden="true"
          />
          <strong>
            <Link
              href="/karakter"
              className="kode tap ml-auto shrink-0 whitespace-nowrap text-signal-hi transition-colors hover:text-frost"
            >
              Semua rekaman &rarr;
            </Link>
          </strong>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {pilihan.map((k, i) => (
            <li key={k.id}>
              <KartuKarakter
                karakter={k}
                nomor={semuaKarakter.indexOf(k) + 1}
                indeks={i}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Faksi terdaftar ---------- */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="whitespace-nowrap font-display text-lg font-semibold uppercase tracking-[0.12em] sm:text-xl">
            Faksi Terdaftar
          </h2>
          <span
            className="hidden h-px flex-1 bg-line sm:block"
            aria-hidden="true"
          />
          <strong>
            <Link
              href="/faksi"
              className="kode tap ml-auto shrink-0 whitespace-nowrap text-signal-hi transition-colors hover:text-frost"
            >
              Detail faksi &rarr;
            </Link>
          </strong>
        </div>

        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {faksi.map((f, i) => (
            <li key={f.slug} className="bg-deck">
              <Link
                href={`/faksi#${f.slug}`}
                className="group flex items-end justify-between gap-3 p-4 transition-colors hover:bg-deck-hi"
              >
                <span>
                  <span className="kode block">
                    FKS-{formatNomor(i + 1, 2)}
                  </span>
                  <span className="mt-1 block font-display text-lg font-semibold uppercase tracking-wide transition-colors group-hover:text-signal-hi">
                    {f.nama}
                  </span>
                </span>
                <span className="font-display text-3xl font-bold leading-none text-signal">
                  {formatNomor(f.anggota.length, 2)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
