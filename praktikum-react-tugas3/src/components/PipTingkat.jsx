// components/PipTingkat.jsx
// Indikator tingkat operator, dari bintang 1-6 berupa segmen miring (server component).
export default function PipTingkat({ nilai, maks = 6 }) {
  if (!nilai) return null;

  return (
    <span
      role="img"
      aria-label={`Tingkat ${nilai} dari ${maks}`}
      className="inline-flex gap-0.75"
    >
      {Array.from({ length: maks }, (_, i) => (
        <span
          key={i}
          className={`h-2.5 w-1.5 skew-x-[-18deg] ${
            i < nilai ? "bg-signal" : "bg-line"
          }`}
        />
      ))}
    </span>
  );
}
