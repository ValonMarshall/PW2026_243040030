// components/TombolPantau.jsx
// Client Component: tombol "tambah ke daftar pantau" (useState + onClick),
// setara dengan TombolSimpan.jsx pada modul.
'use client';

import { useState } from 'react';

export default function TombolPantau({ namaKarakter, jumlahAwal = 8 }) {
  const [dipantau, setDipantau] = useState(false);
  const [jumlah, setJumlah] = useState(jumlahAwal);

  function handleKlik() {
    if (dipantau) {
      setDipantau(false);
      setJumlah((prev) => prev - 1);
    } else {
      setDipantau(true);
      setJumlah((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <button
        type="button"
        onClick={handleKlik}
        aria-pressed={dipantau}
        className={dipantau ? 'tombol' : 'tombol-garis'}
      >
        <span className="font-mono">{dipantau ? '[ OK ]' : '[ + ]'}</span>
        {dipantau ? 'Dalam Daftar Pantau' : 'Tambah ke Daftar Pantau'}
      </button>

      <span className="text-sm text-mute" aria-live="polite">
        <span className="font-mono text-signal-hi">{jumlah}</span> Dokter
        memantau <strong className="font-medium text-frost">{namaKarakter}</strong>
      </span>
    </div>
  );
}
