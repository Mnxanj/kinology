import { steps } from '@/data/content';

export default function Process() {
  return (
    <section id="process" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Как проходит обучение</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">От заявки до диплома — 5 шагов</h2>
        </div>

        <div className="mt-14 grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="bg-white p-6">
              <div className="text-3xl font-extrabold text-neutral-300">{s.n}</div>
              <div className="mt-3 text-sm font-bold text-black">{s.title}</div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-500">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}