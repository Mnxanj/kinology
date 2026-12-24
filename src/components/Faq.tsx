'use client';

import { useState } from 'react';
import { faq } from '@/data/content';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">FAQ</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">Частые вопросы</h2>
        </div>

        <div className="mt-12 border-t border-neutral-200">
          {faq.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={item.q} className="border-b border-neutral-200">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-sm font-bold text-black">{item.q}</span>
                  <span className="text-xl font-light text-black">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="pb-5 text-sm leading-relaxed text-neutral-600">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}