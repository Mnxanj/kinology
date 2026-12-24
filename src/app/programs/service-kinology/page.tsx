import type { Metadata } from 'next';
import { programs } from '@/data/content';
import ContactForm from '@/components/ContactForm';
import Pricing from '@/components/Pricing';

export const metadata: Metadata = {
  title: 'Служебная кинологическая деятельность — переподготовка',
  description: 'Программа «Служебная кинологическая деятельность»: от 256 часов, квалификация «Специалист кинологической службы». 4 тарифа, рассрочка, ФИС ФРДО.',
};

export default function ServiceKinologyPage() {
  const p = programs[1];

  return (
    <main className="min-h-screen bg-white text-stone-900">
      <section className="bg-neutral-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <a href="/" className="hover:text-white">Главная</a>
            <span>→</span>
            <span>Программы</span>
            <span>→</span>
            <span className="text-white">Служебная кинологическая деятельность</span>
          </div>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-neutral-300">{p.subtitle}</p>
          <div className="mt-8 inline-block border border-white/40 px-4 py-2 text-sm font-bold">
            {p.priceFrom}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold text-black">О программе</h2>
              <p className="mt-4 text-neutral-700 leading-relaxed">
                Программа готовит специалистов кинологической службы: содержание и разведение собак, теоретические
                основы дрессировки, подготовка по видам служб, экспертиза кормов и отбор собак-поводырей и спасателей.
                Формат — дистанционный, документ — диплом установленного образца с записью в ФИС ФРДО.
              </p>
            </div>

            <div className="grid gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-3">
              <div className="bg-white p-5">
                <div className="text-xs text-neutral-500">Квалификация</div>
                <div className="mt-1 font-bold text-black">{p.qualification}</div>
              </div>
              <div className="bg-white p-5">
                <div className="text-xs text-neutral-500">Объём</div>
                <div className="mt-1 font-bold text-black">{p.hours}</div>
              </div>
              <div className="bg-white p-5">
                <div className="text-xs text-neutral-500">Срок</div>
                <div className="mt-1 font-bold text-black">{p.duration}</div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-black">Учебный план</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {p.syllabus.map((s) => (
                  <li key={s} className="flex items-start gap-2 border border-neutral-200 p-3 text-sm text-neutral-700">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-black" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="h-fit border border-neutral-200 bg-neutral-50 p-6">
            <div className="text-xs font-bold uppercase tracking-widest text-neutral-500">Стоимость</div>
            <div className="mt-2 text-3xl font-extrabold text-black">{p.priceFrom}</div>
            <div className="mt-1 text-xs text-neutral-500">Скидка −9% ограниченное время</div>
            <a href="#contact"
              className="mt-5 block bg-black px-5 py-3 text-center text-sm font-bold text-white hover:bg-neutral-800">
              Оставить заявку
            </a>
            <div className="mt-4 text-xs text-neutral-500">
              Или позвоните: +7 (999) 000-00-00<br />
              info-cerber-kinology@mail.ru
            </div>
          </aside>
        </div>
      </section>

      <Pricing />

      <ContactForm />
    </main>
  );
}