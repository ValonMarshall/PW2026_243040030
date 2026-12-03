// components/GambarKarakter.jsx
// Pembungkus next/image. Induknya harus `relative` dan punya ukuran
// (mis. kelas `aspect-[3/4]`), karena gambar memakai mode `fill`.
import Image from 'next/image';

const GAMBAR_CADANGAN = '/karakter/placeholder.svg';

export default function GambarKarakter({
  src,
  alt,
  sizes,
  loading = 'lazy',
  className = '',
}) {
  // Jika field `gambar` kosong, tampilkan placeholder umum.
  const sumber = src || GAMBAR_CADANGAN;

  return (
    <Image
      src={sumber}
      alt={alt}
      fill
      sizes={sizes}
      loading={loading}
      // File .svg tidak perlu (dan tidak bisa) dioptimasi oleh Next.js
      unoptimized={sumber.endsWith('.svg')}
      className={`object-cover ${className}`}
    />
  );
}
