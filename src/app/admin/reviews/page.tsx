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

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/reviews', { cache: 'no-store' });
      const data = await res.json();
      setReviews(data.reviews || []);
    } catch {
      setMessage({ type: 'err', text: 'Не удалось загрузить отзывы' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      city: String(fd.get('city') || '').trim(),
      rating: Number(fd.get('rating') || 5),
      text: String(fd.get('text') || '').trim(),
      photo: String(fd.get('photo') || '').trim(),
    };

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Ошибка');
      setMessage({ type: 'ok', text: 'Отзыв добавлен' });
      form.reset();
      load();
    } catch (err) {
      setMessage({ type: 'err', text: err instanceof Error ? err.message : 'Не удалось сохранить' });
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(id: string) {
    if (!confirm('Удалить отзыв?')) return;
    try {
      const res = await fetch('/api/reviews/' + id, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setReviews((prev) => prev.filter((r) => r.id !== id));
    } catch {
      setMessage({ type: 'err', text: 'Не удалось удалить' });
    }
  }

  return (
    <main className="min-h-screen bg-white py-12 text-stone-900">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-2xl font-extrabold text-black">Управление отзывами</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Форма ниже добавляет отзыв в файл <code>data/reviews.json</code>. Он сразу появится на главной.
        </p>

        <form onSubmit={onSubmit} className="mt-8 border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-lg font-bold text-black">Добавить отзыв</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-neutral-700">Имя *</label>
              <input name="name" required placeholder="Ольга В."
                className="w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-neutral-700">Город *</label>
              <input name="city" required placeholder="Казань"
                className="w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-neutral-700">Оценка *</label>
              <select name="rating" defaultValue="5"
                className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-black">
                <option value="5">★★★★★ (5)</option>
                <option value="4">★★★★ (4)</option>
                <option value="3">★★★ (3)</option>
                <option value="2">★★ (2)</option>
                <option value="1">★ (1)</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-neutral-700">Фото (необязательно)</label>
              <input name="photo" placeholder="olga.jpg"
                className="w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black" />
              <p className="mt-1 text-[11px] text-neutral-500">
                Имя файла из <code>public/reviews/</code>, например <code>olga.jpg</code>
              </p>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-neutral-700">Текст отзыва *</label>
              <textarea name="text" required rows={4} placeholder="Очень довольна курсом..."
                className="w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black" />
            </div>
          </div>

          {message && (
            <div className={
              'mt-4 border px-3 py-2 text-sm ' +
              (message.type === 'ok'
                ? 'border-black bg-white text-black'
                : 'border-red-600 bg-red-50 text-red-700')
            }>
              {message.text}
            </div>
          )}

          <button type="submit" disabled={saving}
            className="mt-4 bg-black px-5 py-2.5 text-sm font-bold text-white hover:bg-neutral-800 disabled:opacity-60">
            {saving ? 'Сохраняем...' : 'Добавить отзыв'}
          </button>
        </form>

        <h2 className="mt-10 text-lg font-bold text-black">Существующие отзывы</h2>
        {loading ? (
          <p className="mt-3 text-sm text-neutral-500">Загрузка…</p>
        ) : reviews.length === 0 ? (
          <p className="mt-3 text-sm text-neutral-500">Отзывов пока нет.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {reviews.map((r) => (
              <li key={r.id} className="border border-neutral-200 bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-bold text-black">{r.name} · {r.city}</div>
                    <div className="text-xs text-neutral-500">{r.date} · оценка {r.rating}/5</div>
                    <p className="mt-2 text-sm text-neutral-700">{r.text}</p>
                  </div>
                  <button onClick={() => onDelete(r.id)}
                    className="text-xs font-semibold text-red-600 hover:text-red-800">
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}