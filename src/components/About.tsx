export default function About() {
  return (
    <section id="about" className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">О центре</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              Кинологический центр «Цербер»
            </h2>
            <p className="mt-5 leading-relaxed text-neutral-600">
              Мы готовим специалистов для работы с собаками: от владельцев и заводчиков до сотрудников питомников,
              клубов и кинологических служб. Программы сочетают теорию (анатомия, физиология, зоопсихология, ветеринария)
              и практические основы дрессировки и разведения.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Диплом о профессиональной переподготовке установленного образца',
                'Внесение сведений в ФИС ФРДО',
                'Доступ к материалам 24/7 из любого города',
                'Поддержка преподавателей и кураторов',
                'Рассрочка и налоговый вычет 13%',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                  <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-black" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-neutral-200 bg-white p-10">
            <div className="flex items-center">
              <img src="/logo.jpg" alt="Цербер — Кинологический центр" className="h-14 w-auto" />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-neutral-600">
              «Цербер» — образовательный проект для тех, кто хочет превратить любовь к собакам в профессию.
              Мы объединили методики классической кинологии и подготовку специалистов кинологических служб.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px border border-neutral-200 bg-neutral-200">
              <div className="bg-white p-5">
                <div className="text-2xl font-extrabold text-black">95%</div>
                <div className="mt-1 text-xs text-neutral-500">рекомендуют курсы</div>
              </div>
              <div className="bg-white p-5">
                <div className="text-2xl font-extrabold text-black">2</div>
                <div className="mt-1 text-xs text-neutral-500">программы переподготовки</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}