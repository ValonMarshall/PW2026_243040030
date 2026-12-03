// components/KartuKarakter.jsx
// Kartu karakter yang bisa diklik menuju /karakter/[id].
// Tidak memakai hook sehingga bisa dipakai di Server maupun Client Component.
import Link from 'next/link';
import GambarKarakter from '@/components/GambarKarakter';
import PipTingkat from '@/components/PipTingkat';
import { formatNomor } from '@/lib/format';

export default function KartuKarakter({ karakter, nomor, indeks = 0 }) {
  return (
    <Link
      href={`/karakter/${karakter.id}`}
      style={{ '--i': indeks }}
      className="masuk cut group block border border-line bg-deck transition-colors hover:border-signal focus-visible:border-signal"
    >
      <div className="pindai relative aspect-[3/4] overflow-hidden border-b border-line bg-void">
        <GambarKarakter
          src={karakter.gambar}
          alt={`Potret ${karakter.nama}`}
          sizes="(min-width: 1536px) 15vw, (min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"
          className="transition duration-500 group-hover:scale-[1.04] group-hover:brightness-110"
        />
        <span className="kode absolute left-0 top-3 bg-void/85 py-0.5 pl-2 pr-2.5 text-signal-hi">
          No.{formatNomor(nomor)}
        </span>
        {karakter.peran && (
          <span className="kode absolute bottom-2 right-0 max-h-[70%] overflow-hidden bg-void/85 px-0.5 py-1.5 [writing-mode:vertical-rl]">
            {karakter.peran}
          </span>
        )}
      </div>

      <div className="space-y-1.5 p-3.5">
        <h3 className="font-display text-base font-semibold uppercase leading-tight sm:text-lg tracking-wide text-frost transition-colors group-hover:text-signal-hi">
          {karakter.nama}
        </h3>
        <div className="flex items-center justify-between gap-2">
          <p className="flex min-w-0 items-center gap-2 text-sm text-mute">
            <span className="size-1.5 shrink-0 bg-signal" aria-hidden="true" />
            <span className="truncate">{karakter.faksi}</span>
          </p>
          <PipTingkat nilai={karakter.tingkat} />
        </div>
      </div>
    </Link>
  );
}
