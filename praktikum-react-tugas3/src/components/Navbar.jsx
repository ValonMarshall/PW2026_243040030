// components/Navbar.jsx
// Client Component: memakai usePathname() untuk menandai menu yang sedang aktif.
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import JamTerminal from '@/components/JamTerminal';
import { situs } from '@/data/situs';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/karakter', label: 'Arsip Karakter', pendek: 'Arsip' },
  { href: '/faksi', label: 'Faksi' },
  { href: '/tentang', label: 'Tentang' },
];

function LogoGlyph() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
      <path
        d="M16 2.5 27.5 9v14L16 29.5 4.5 23V9Z"
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth="1.5"
      />
      <path d="M16 10 21.5 16 16 22 10.5 16Z" fill="var(--color-signal-hi)" />
      <path
        d="M16 2.5v4M16 25.5v4"
        stroke="var(--color-signal)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-void/95 [@media(max-height:500px)]:static">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl flex-wrap items-stretch justify-between gap-x-6 px-4 sm:px-6 2xl:max-w-[88rem]"
      >
        <Link href="/" className="flex items-center gap-3 py-3">
          <LogoGlyph />
          <span className="leading-none">
            <span className="block font-display text-lg font-bold tracking-[0.22em] text-frost">
              {situs.nama}
            </span>
            <span className="kode mt-1 block text-[10px]">{situs.subjudul}</span>
          </span>
        </Link>

        <ul className="order-last -mx-4 flex w-[calc(100%+2rem)] items-stretch overflow-x-auto border-t border-line px-1 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-4 md:order-none md:mx-0 md:w-auto md:border-t-0 md:px-0">
          {daftarLink.map((item, i) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <li key={item.href} className="flex">
                <Link
                  href={item.href}
                  aria-current={aktif ? 'page' : undefined}
                  className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-2.5 py-3 font-display text-[13px] uppercase tracking-[0.08em] sm:px-3 sm:tracking-[0.14em] transition-colors ${
                    aktif
                      ? 'border-signal bg-signal/10 text-signal-hi'
                      : 'border-transparent text-mute hover:text-frost'
                  }`}
                >
                  <span className="hidden font-mono text-[10px] text-dim sm:inline">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.pendek ? (
                    <>
                      <span className="sm:hidden">{item.pendek}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </>
                  ) : (
                    item.label
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <JamTerminal className="hidden lg:flex" />
      </nav>
    </header>
  );
}
