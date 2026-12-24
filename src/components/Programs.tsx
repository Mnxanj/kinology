import { programs } from '@/data/content';

export default function Programs() {
  return (
    <section id="programs" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Программы</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">Выберите направление</h2>
          <p className="mt-4 text-neutral-600">
            Обе программы доступны полностью дистанционно. По завершении — диплом и запись в ФИС ФРДО.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {programs.map((p) => (
            <article key={p.id} className="flex flex-col border border-neutral-200 bg-white p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-extrabold text-black">{p.title}</h3>
                  <p className="mt-1 text-sm text-neutral-500">{p.subtitle}</p>
                </div>
                <span className="shrink-0 border border-black px-3 py-1 text-xs font-bold text-black">
                  {p.priceFrom}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-px border border-neutral-200 bg-neutral-200 text-sm">
                <div className="bg-white p-4">
                  <div className="text-xs text-neutral-500">Квалификация</div>
                  <div className="mt-1 font-semibold text-black">{p.qualification}</div>
                </div>
                <div className="bg-white p-4">
                  <div className="text-xs text-neutral-500">Объём</div>
                  <div className="mt-1 font-semibold text-black">{p.hours}</div>
                </div>
                <div className="col-span-2 bg-white p-4">
                  <div className="text-xs text-neutral-500">Срок обучения</div>
                  <div className="mt-1 font-semibold text-black">{p.duration}</div>
                </div>
              </div>

              <div className="mt-7">
                <div className="text-sm font-bold text-black">Ключевые дисциплины</div>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {p.syllabus.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-neutral-600">
                      <span className="mt-1.5 inline-block h-1 w-1 shrink-0 bg-black" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-neutral-200 pt-5">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center border border-black bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-neutral-800"
                >
                  Записаться на программу
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}