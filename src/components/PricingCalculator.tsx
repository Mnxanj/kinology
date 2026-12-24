'use client';

import { useState } from 'react';
import { tariffs } from '@/data/content';

const TARIFF_PRICES: Record<string, number> = {
  self: 35980,
  basic: 40990,
  advanced: 60980,
  premium: 79980,
};

const INSTALLMENTS = [3, 6, 12];

function fmt(n: number) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export default function PricingCalculator() {
  const [tariffId, setTariffId] = useState('advanced');
  const [months, setMonths] = useState(12);

  const price = TARIFF_PRICES[tariffId] || 0;
  const monthly = months > 0 ? Math.ceil(price / months) : price;
  const taxRefund = Math.round(price * 0.13);

  const tariff = tariffs.find((t) => t.id === tariffId);

  return (
    <div className="border border-neutral-200 bg-white p-8">
      <div className="flex items-baseline justify-between">
        <div>
          <h3 className="text-xl font-extrabold text-black">Калькулятор стоимости</h3>
          <p className="mt-1 text-sm text-neutral-500">
            Выберите тариф и срок рассрочки — мы посчитаем платёж и налоговый вычет
          </p>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-xs font-bold uppercase tracking-widest text-neutral-500">Тариф</div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tariffs.map((t) => {
            const active = tariffId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTariffId(t.id)}
                className={
                  'border px-3 py-2 text-sm font-semibold transition ' +
                  (active
                    ? 'border-black bg-black text-white'
                    : 'border-neutral-300 bg-white text-black hover:border-black')
                }
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <div className="text-xs font-bold uppercase tracking-widest text-neutral-500">Срок рассрочки</div>
        <div className="mt-3 flex gap-2">
          {INSTALLMENTS.map((m) => {
            const active = months === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMonths(m)}
                className={
                  'border px-4 py-2 text-sm font-semibold transition ' +
                  (active
                    ? 'border-black bg-black text-white'
                    : 'border-neutral-300 bg-white text-black hover:border-black')
                }
              >
                {m} мес.
              </button>
            );
          })}
        </div>
      </div>

      {tariff && (
        <div className="mt-4 text-xs text-neutral-500">
          Объём курса: <span className="font-semibold text-black">{tariff.hours}</span>
        </div>
      )}

      <div className="mt-4 grid gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-3">
        <div className="bg-white p-5">
          <div className="text-xs text-neutral-500">Стоимость</div>
          <div className="mt-1 text-2xl font-extrabold text-black">{fmt(price)} ₽</div>
          <div className="text-xs text-neutral-500">уже со скидкой −9%</div>
        </div>
        <div className="bg-white p-5">
          <div className="text-xs text-neutral-500">Платёж в месяц</div>
          <div className="mt-1 text-2xl font-extrabold text-black">{fmt(monthly)} ₽</div>
          <div className="text-xs text-neutral-500">на {months} мес. без переплаты</div>
        </div>
        <div className="bg-white p-5">
          <div className="text-xs text-neutral-500">Налоговый вычет 13%</div>
          <div className="mt-1 text-2xl font-extrabold text-black">{fmt(taxRefund)} ₽</div>
          <div className="text-xs text-neutral-500">вернётся через ФНС</div>
        </div>
      </div>

      <a
        href="#contact"
        className="mt-6 block bg-black px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-neutral-800"
      >
        Оставить заявку на тариф «{tariff ? tariff.name : 'выбранный'}»
      </a>
    </div>
  );
}