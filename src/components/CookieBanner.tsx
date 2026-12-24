'use client';

import { useEffect, useState } from 'react';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem('cerber_cookie_ok');
      if (!v) setShow(true);
    } catch {}
  }, []);

  function accept() {
    try { localStorage.setItem('cerber_cookie_ok', '1'); } catch {}
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-800 bg-neutral-950 p-4 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-neutral-300">
          Мы используем cookie для работы сайта и анализа посещаемости. Продолжая использование сайта, вы соглашаетесь
          с <a href="/privacy" className="underline">политикой конфиденциальности</a> и{' '}
          <a href="/offer" className="underline">офертой</a>.
        </p>
        <button onClick={accept}
          className="shrink-0 bg-white px-5 py-2 text-xs font-bold text-black hover:bg-neutral-200">
          Принять
        </button>
      </div>
    </div>
  );
}