// components/JudulHalaman.jsx
// Kepala halaman yang dipakai berulang: kode seksi + judul + keterangan.
export default function JudulHalaman({ kode, judul, children }) {
  return (
    <header className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="kode text-signal-hi">{kode}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      <h1 className="font-display text-3xl font-bold uppercase tracking-wide text-frost sm:text-4xl">
        {judul}
      </h1>
      {children && <p className="max-w-2xl text-mute">{children}</p>}
    </header>
  );
}
