'use client';

import { useState } from 'react';

const links = [
  { href: '/programs/kinology', label: 'Кинология' },
  { href: '/programs/service-kinology', label: 'Служебная кинология' },
  { href: '/about', label: 'О центре' },
  { href: '/faq', label: 'Вопросы' },
  { href: '/contacts', label: 'Контакты' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center">
          <img src="/logo.jpg" alt="Цербер — Кинологический центр" className="h-12 w-auto" />
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-neutral-600 transition hover:text-black">
              {l.label}
            </a>
          ))}
          <a
            href="/#contact"
            className="border border-black bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Оставить заявку
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center border border-neutral-300 p-2 text-neutral-800 lg:hidden"
          aria-label="Меню"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-neutral-800">
                {l.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 border border-black bg-black px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Оставить заявку
            </a>
          </div>
        </div>
      )}
    </header>
  );
}