'use client';

import { useEffect, useState } from 'react';

const DURATION_MS = 3 * 24 * 60 * 60 * 1000; // 3 дня
const KEY = 'cerber_promo_deadline';

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

export default function DiscountTimer() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let deadline = 0;
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) {
        deadline = parseInt(stored, 10) || 0;
        if (!deadline || deadline < Date.now()) {
          deadline = Date.now() + DURATION_MS;
          localStorage.setItem(KEY, String(deadline));
        }
      } else {
        deadline = Date.now() + DURATION_MS;
        localStorage.setItem(KEY, String(deadline));
      }
    } catch {
      deadline = Date.now() + DURATION_MS;
    }

    const tick = () => {
      setRemaining(Math.max(0, deadline - Date.now()));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (remaining === null) {
    return (
      <div className="inline-flex items-center gap-3 border border-neutral-300 bg-white px-5 py-3 text-sm text-neutral-500">
        До конца акции −9%: —
      </div>
    );
  }

  const d = Math.floor(remaining / (24 * 60 * 60 * 1000));
  const h = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const m = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
  const s = Math.floor((remaining % (60 * 1000)) / 1000);

  return (
    <div className="inline-flex flex-wrap items-center gap-3 border border-black bg-black px-5 py-3 text-white">
      <span className="text-xs font-bold uppercase tracking-widest text-neutral-300">
        До конца акции −9%
      </span>
      <span className="font-mono text-lg font-bold">
        {pad(d)} дн. {pad(h)}:{pad(m)}:{pad(s)}
      </span>
    </div>
  );
}