'use client';

import { useEffect, useRef, useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [devNote, setDevNote] = useState('');
  const hpRef = useRef<HTMLInputElement>(null);
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    setDevNote('');

    const form = e.currentTarget;
    const fd = new FormData(form);
    const honeypotValue = hpRef.current ? hpRef.current.value : '';
    const msOnPage = loadedAtRef.current > 0 ? Date.now() - loadedAtRef.current : 0;

    const payload = {
      name: String(fd.get('name') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      program: String(fd.get('program') || '').trim(),
      message: String(fd.get('message') || '').trim(),
      consent: fd.get('consent') === 'on',
      _hp: honeypotValue,
      _t: msOnPage,
    };

    if (!payload.consent) {
      setStatus('error');
      setErrorMsg('Нужно согласие на обработку персональных данных');
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        cache: 'no-store',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Не удалось отправить заявку (' + res.status + ')');
      }
      setStatus('success');
      if (data.dev) setDevNote(data.note || 'Режим разработки: заявка записана в консоль сервера.');
      form.reset();
      if (hpRef.current) hpRef.current.value = '';
    } catch (err) {
      console.error('[contact form]', err);
      setStatus('error');
      const raw = err instanceof Error ? err.message : 'Неизвестная ошибка';
      if (raw.toLowerCase().includes('fetch')) {
        setErrorMsg('Сервер недоступен. Проверьте, что npm run dev запущен и откройте /api/health в браузере.');
      } else {
        setErrorMsg(raw);
      }
    }
  }

  return (
    <section id="contact" className="bg-neutral-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-400">Контакты</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Оставьте заявку на обучение</h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-400">
              Заполните форму — специалист свяжется с вами, поможет выбрать программу и тариф,
              расскажет о документах и старте потока.
            </p>

            <div className="mt-8 space-y-3 text-sm text-neutral-300">
              <div>Телефон: <span className="font-semibold text-white">+7 (999) 000-00-00</span></div>
              <div>E-mail: <span className="font-semibold text-white">info-cerber-kinology@mail.ru</span></div>
              <div>Формат: <span className="font-semibold text-white">дистанционно, по всей России</span></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="relative bg-white p-8 text-black">
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-9999px',
                top: 'auto',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
              }}
            >
              <label htmlFor="_hp_field">Не заполняйте это поле</label>
              <input
                ref={hpRef}
                id="_hp_field"
                name="_hp_field"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-neutral-700">Имя *</label>
                <input name="name" required placeholder="Иван Иванов"
                  className="w-full border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-black" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-neutral-700">Телефон *</label>
                <input name="phone" required placeholder="+7 (___) ___-__-__"
                  className="w-full border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-black" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-neutral-700">E-mail *</label>
                <input name="email" type="email" required placeholder="you@mail.ru"
                  className="w-full border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-black" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-neutral-700">Программа</label>
                <select name="program"
                  className="w-full border border-neutral-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-black">
                  <option>Кинология (от 12 900 ₽)</option>
                  <option>Служебная кинологическая деятельность — Самостоятельный</option>
                  <option>Служебная кинологическая деятельность — Базовый</option>
                  <option>Служебная кинологическая деятельность — Продвинутый</option>
                  <option>Служебная кинологическая деятельность — Премиум</option>
                  <option>Пока не определился — нужна консультация</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-neutral-700">Комментарий</label>
                <textarea name="message" rows={3} placeholder="Удобное время для звонка, вопросы по рассрочке..."
                  className="w-full border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-black" />
              </div>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-2 text-xs text-neutral-700 cursor-pointer">
                  <input name="consent" type="checkbox" className="mt-0.5" />
                  <span>
                    Я согласен(а) на обработку персональных данных согласно{' '}
                    <a href="/privacy" className="underline hover:text-black" target="_blank">политике конфиденциальности</a>
                    {' '}и условиям{' '}
                    <a href="/offer" className="underline hover:text-black" target="_blank">публичной оферты</a>
                  </span>
                </label>
              </div>
            </div>

            {status === 'success' && (
              <div className="mt-4 border border-black bg-neutral-100 px-4 py-3 text-sm font-medium text-black">
                <div>Заявка отправлена! Мы свяжемся с вами в ближайшее время.</div>
                {devNote && <div className="mt-1 text-xs font-normal text-neutral-500">{devNote}</div>}
              </div>
            )}
            {status === 'error' && (
              <div className="mt-4 border border-red-600 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            <button type="submit" disabled={status === 'sending'}
              className="mt-5 w-full bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-neutral-800 disabled:opacity-60">
              {status === 'sending' ? 'Отправляем...' : 'Отправить заявку'}
            </button>
            <p className="mt-3 text-center text-[11px] text-neutral-400">
              Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных и офертой.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}