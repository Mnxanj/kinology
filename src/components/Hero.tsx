export default function Hero() {
  return (
    <section className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center border border-white/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-neutral-300">
            Дистанционное обучение · Диплом и ФИС ФРДО
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Станьте профессиональным кинологом
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Две программы профессиональной переподготовки: классическая «Кинология» и «Служебная кинологическая деятельность».
            Учитесь онлайн, получайте поддержку преподавателей и документ установленного образца.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#programs"
              className="bg-white px-7 py-3 text-sm font-bold text-black transition hover:bg-neutral-200"
            >
              Выбрать программу
            </a>
            <a
              href="#contact"
              className="border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Получить консультацию
            </a>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-2 gap-px border border-white/15 bg-white/10 sm:grid-cols-4">
            {[
              ['256–264', 'академ. часа'],
              ['1–1,5', 'месяца обучения'],
              ['100%', 'онлайн-формат'],
              ['13%', 'налоговый вычет'],
            ].map(([v, l]) => (
              <div key={l} className="bg-neutral-950 p-5">
                <div className="text-2xl font-extrabold text-white">{v}</div>
                <div className="mt-1 text-xs text-neutral-400">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}