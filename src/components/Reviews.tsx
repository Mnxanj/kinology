'use client';

import { useEffect, useState } from 'react';

type Review = {
  id: string;
  name: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
  photo?: string;
};

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/reviews', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setReviews(Array.isArray(data?.reviews) ? data.reviews : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="reviews" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Отзывы</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">Что говорят выпускники</h2>
          <p className="mt-4 text-neutral-600">Реальные отзывы тех, кто прошёл обучение в центре «Цербер».</p>
        </div>

        {loading ? (
          <p className="mt-14 text-center text-sm text-neutral-500">Загрузка отзывов…</p>
        ) : reviews.length === 0 ? (
          <p className="mt-14 text-center text-sm text-neutral-500">Пока нет отзывов.</p>
        ) : (
          <div className="mt-14 grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white p-7">
                <div className="flex items-center gap-1 text-sm">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={n <= r.rating ? 'text-black' : 'text-neutral-300'}>★</span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-neutral-700">«{r.text}»</p>
                <div className="mt-5 flex items-center gap-3 border-t border-neutral-100 pt-4">
                  {r.photo ? (
                    <img
                      src={'/reviews/' + r.photo}
                      alt={r.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-sm font-bold text-black">
                      {r.name.trim().charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="text-sm font-bold text-black">{r.name}</div>
                    <div className="text-xs text-neutral-500">{r.city}</div>
                  </div>
                  <div className="text-xs text-neutral-400">{r.date}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}