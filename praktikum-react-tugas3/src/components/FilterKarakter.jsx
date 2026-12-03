// components/FilterKarakter.jsx
// Client Component: memfilter kartu berdasarkan faksi dan kata kunci (useState).
"use client";

import { useState } from "react";
import KartuKarakter from "@/components/KartuKarakter";
import { formatNomor } from "@/lib/format";

const SEMUA = "Semua";

export default function FilterKarakter({ daftar, faksi }) {
  const [faksiAktif, setFaksiAktif] = useState(SEMUA);
  const [kueri, setKueri] = useState("");

  // Nomor rekaman mengikuti urutan asli data, bukan hasil filter.
  const bernomor = daftar.map((k, i) => ({ ...k, nomor: i + 1 }));
  const kata = kueri.trim().toLowerCase();

  const tampil = bernomor.filter((k) => {
    const cocokFaksi = faksiAktif === SEMUA || k.faksi === faksiAktif;
    const cocokKata =
      kata === "" ||
      k.nama.toLowerCase().includes(kata) ||
      k.peran.toLowerCase().includes(kata);
    return cocokFaksi && cocokKata;
  });

  function reset() {
    setFaksiAktif(SEMUA);
    setKueri("");
  }

  return (
    <section aria-label="Daftar karakter" className="space-y-6">
      <div className="brk border border-line bg-deck p-4 sm:p-5">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kode mb-2.5">Filter faksi</p>
            <div
              role="group"
              aria-label="Filter faksi"
              className="flex flex-wrap gap-1.5"
            >
              {[SEMUA, ...faksi].map((nama) => {
                const aktif = nama === faksiAktif;
                return (
                  <button
                    key={nama}
                    type="button"
                    onClick={() => setFaksiAktif(nama)}
                    aria-pressed={aktif}
                    className={`tap cursor-pointer border px-3 py-1.5 font-display text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                      aktif
                        ? "border-signal bg-signal text-void"
                        : "border-line text-mute hover:border-line-hi hover:text-frost"
                    }`}
                  >
                    {nama}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="tap flex min-w-0 items-center gap-2.5 border-b border-line-hi pb-1.5 transition-colors focus-within:border-signal md:w-72">
            <span className="font-mono text-sm text-signal" aria-hidden="true">
              &gt;
            </span>
            <span className="sr-only">Cari nama atau peran</span>
            <input
              type="search"
              value={kueri}
              onChange={(e) => setKueri(e.target.value)}
              placeholder="cari nama / peran"
              autoComplete="off"
              className="w-full min-w-0 bg-transparent py-2 font-mono text-sm text-frost placeholder:text-dim focus:outline-none"
            />
          </label>
        </div>

        <p className="kode mt-4 border-t border-line pt-3" aria-live="polite">
          Menampilkan{" "}
          <span className="text-signal-hi">
            {formatNomor(tampil.length, 2)}
          </span>{" "}
          / {formatNomor(daftar.length, 2)} rekaman
        </p>
      </div>

      {tampil.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 2xl:grid-cols-6">
          {tampil.map((k, i) => (
            <li key={k.id}>
              <KartuKarakter karakter={k} nomor={k.nomor} indeks={i} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="arsir border border-dashed border-line-hi p-10 text-center">
          <p className="kode text-signal-hi">Tidak ada rekaman yang cocok</p>
          <p className="mt-2 text-mute">
            Coba kata kunci lain atau pilih faksi yang berbeda.
          </p>
          <button type="button" onClick={reset} className="tombol-garis mt-5">
            Reset filter
          </button>
        </div>
      )}
    </section>
  );
}
