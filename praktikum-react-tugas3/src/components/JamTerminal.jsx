// components/JamTerminal.jsx
// Client Component: jam digital di navbar (butuh useState + useEffect).
'use client';

import { useEffect, useState } from 'react';

function formatWaktu() {
  return new Date()
    .toLocaleTimeString('id-ID', { hour12: false, timeZone: 'Asia/Jakarta' })
    .replaceAll('.', ':');
}

export default function JamTerminal({ className = '' }) {
  // null dulu agar HTML dari server dan browser sama (menghindari hydration mismatch)
  const [waktu, setWaktu] = useState(null);

  useEffect(() => {
    const tick = () => setWaktu(formatWaktu());
    const awal = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(awal);
      clearInterval(timer);
    };
  }, []);

  return (
    <div className={`items-center gap-3 self-center ${className}`}>
      <span className="flex items-center gap-2">
        <span className="kedip size-1.5 bg-signal" aria-hidden="true" />
        <span className="kode text-signal-hi">Online</span>
      </span>
      <span className="font-mono text-sm tabular-nums text-frost">
        {waktu ?? '--:--:--'}
        <span className="ml-1.5 text-[10px] tracking-widest text-mute">WIB</span>
      </span>
    </div>
  );
}
