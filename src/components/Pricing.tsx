import { tariffs } from '@/data/content';
import DiscountTimer from './DiscountTimer';
import PricingCalculator from './PricingCalculator';

export default function Pricing() {
  return (
    <section id="pricing" className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Стоимость</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            Тарифы программы «Служебная кинологическая деятельность»
          </h2>
          <p className="mt-4 text-neutral-600">
            Скидка <span className="font-bold text-black">−9%</span> ограниченное время.
            Рассрочка от 2 998 ₽/мес. Программа «Кинология» — <span className="font-bold text-black">от 12 900 ₽</span>.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <DiscountTimer />
        </div>

        <div className="mt-10 grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2 xl:grid-cols-4">
          {tariffs.map((t) => (
            <div
              key={t.id}
              className={'relative flex flex-col bg-white p-7 ' + (t.highlighted ? 'ring-2 ring-black' : '')}
            >
              {t.badge && (
                <span className="absolute -top-px left-6 bg-black px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">
                  {t.badge}
                </span>
              )}
              <h3 className="text-lg font-extrabold text-black">{t.name}</h3>
              <div className="mt-1 text-xs font-semibold text-neutral-500">{t.hours}</div>

              <div className="mt-5">
                <div className="text-3xl font-extrabold text-black">{t.price}</div>
                <div className="text-sm text-neutral-400 line-through">{t.oldPrice}</div>
                {t.installment && (
                  <div className="mt-1 text-xs font-semibold text-neutral-700">{t.installment}</div>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-neutral-600">
                    <span className="mt-1.5 inline-block h-1 w-1 shrink-0 bg-black" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={
                  'mt-7 inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold transition ' +
                  (t.highlighted
                    ? 'bg-black text-white hover:bg-neutral-800'
                    : 'border border-black text-black hover:bg-black hover:text-white')
                }
              >
                Выбрать тариф
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-neutral-200 bg-white p-6 text-center text-sm text-neutral-700">
          Налоговый вычет <strong className="text-black">13%</strong> от стоимости обучения · Рассрочка до 12 месяцев · Документы в ФИС ФРДО
        </div>

        <div className="mt-12">
          <PricingCalculator />
        </div>
      </div>
    </section>
  );
}