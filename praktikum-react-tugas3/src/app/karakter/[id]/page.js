//  Detail Karakter (Dynamic Route)
import Link from "next/link";
import { notFound } from "next/navigation";
import GambarKarakter from "@/components/GambarKarakter";
import PipTingkat from "@/components/PipTingkat";
import TombolPantau from "@/components/TombolPantau";
import { semuaKarakter, ambilKarakter, ambilTetangga } from "@/lib/karakter";
import { formatNomor } from "@/lib/format";

// Menyiapkan halaman statis untuk setiap id yang ada di data/karakter.js
export function generateStaticParams() {
  return semuaKarakter.map((k) => ({ id: k.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const karakter = ambilKarakter(id);
  return { title: karakter ? karakter.nama : "Rekaman Tidak Ditemukan" };
}

export default async function DetailKarakterPage({ params }) {
  // Next.js 16: params adalah Promise, wajib di-await
  const { id } = await params;
  const karakter = ambilKarakter(id);

  if (!karakter) {
    notFound();
  }

  const { nomor, total, sebelumnya, berikutnya } = ambilTetangga(id);
  const paragraf = karakter.deskripsi
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const profil = Object.entries(karakter.profil ?? {});

  return (
    <div className="space-y-8">
      <Link
        href="/karakter"
        className="kode tap text-signal-hi transition-colors hover:text-frost"
      >
        &larr; Kembali ke arsip
      </Link>

      <article className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Potret */}
        <figure className="lg:col-span-5">
          <div className="brk relative mx-auto aspect-3/4 max-w-sm overflow-hidden border border-line-hi bg-deck lg:max-w-none">
            <GambarKarakter
              src={karakter.gambar}
              alt={`Potret ${karakter.nama}`}
              sizes="(min-width: 1024px) 40vw, 90vw"
              loading="eager"
            />
          </div>
          <figcaption className="kode mx-auto mt-2 flex max-w-sm justify-between lg:max-w-none">
            <span>Potret // Arsip</span>
            <span className="text-signal-hi">REC-{formatNomor(nomor)}</span>
          </figcaption>
          <div
            className="penggaris mx-auto mt-2 max-w-sm lg:max-w-none"
            aria-hidden="true"
          />
        </figure>

        {/* Berkas */}
        <div className="space-y-8 lg:col-span-7">
          <header className="space-y-4">
            <p className="kode">
              Rekaman{" "}
              <span className="text-signal-hi">{formatNomor(nomor)}</span> /{" "}
              {formatNomor(total)}
              {karakter.namaKode && <> &nbsp;·&nbsp; {karakter.namaKode}</>}
            </p>

            <h1 className="wrap-break-word font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-6xl">
              {karakter.nama}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <span className="inline-flex items-center gap-2 border border-line-hi bg-signal/10 px-3 py-1 font-display text-sm font-medium uppercase tracking-[0.12em] text-signal-hi">
                <span className="size-1.5 bg-signal" aria-hidden="true" />
                {karakter.faksi}
              </span>
              {karakter.peran && (
                <span className="kode text-frost">{karakter.peran}</span>
              )}
              <PipTingkat nilai={karakter.tingkat} />
            </div>
          </header>

          {profil.length > 0 && (
            <section aria-labelledby="judul-profil">
              <h2 id="judul-profil" className="kode mb-2 text-signal-hi">
                Data profil
              </h2>
              <dl className="divide-y divide-line border-y border-line">
                {profil.map(([kunci, nilai]) => (
                  <div key={kunci} className="flex items-baseline gap-3 py-2.5">
                    <dt className="kode shrink-0">{kunci}</dt>
                    <span
                      className="-translate-y-0.5 flex-1 border-b border-dotted border-dim"
                      aria-hidden="true"
                    />
                    <dd className="text-right font-medium text-frost">
                      {nilai}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section aria-labelledby="judul-catatan">
            <h2 id="judul-catatan" className="kode mb-3 text-signal-hi">
              Catatan arsip
            </h2>
            <div className="space-y-4 border-l-2 border-line-hi pl-5 leading-relaxed text-frost/90">
              {paragraf.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          <div className="border-t border-line pt-6">
            <TombolPantau namaKarakter={karakter.nama} />
          </div>
        </div>
      </article>

      {/* Navigasi antar rekaman */}
      <nav
        aria-label="Navigasi rekaman"
        className="grid gap-px border border-line bg-line sm:grid-cols-2"
      >
        {[
          { item: sebelumnya, arah: "← Rekaman sebelumnya", rata: "text-left" },
          {
            item: berikutnya,
            arah: "Rekaman berikutnya →",
            rata: "sm:text-right",
          },
        ].map(({ item, arah, rata }) =>
          item ? (
            <Link
              key={arah}
              href={`/karakter/${item.id}`}
              className={`group bg-deck p-4 transition-colors hover:bg-deck-hi ${rata}`}
            >
              <span className="kode block">{arah}</span>
              <span className="mt-1 block font-display text-lg font-semibold uppercase tracking-wide transition-colors group-hover:text-signal-hi">
                {item.nama}
              </span>
            </Link>
          ) : (
            <div
              key={arah}
              className="arsir hidden bg-deck sm:block"
              aria-hidden="true"
            />
          ),
        )}
      </nav>
    </div>
  );
}
