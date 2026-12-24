export default function Diploma() {
  return (
    <section id="diploma" className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Документ об образовании</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              Диплом установленного образца + ФИС ФРДО
            </h2>
            <p className="mt-5 leading-relaxed text-neutral-600">
              После успешного завершения программы вы получаете диплом о профессиональной переподготовке.
              Сведения вносятся в Федеральный реестр документов об образовании (ФИС ФРДО), что подтверждает
              легитимность документа.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Диплом действует на всей территории России, бессрочно',
                'Регистрация в ФИС ФРДО',
                'Даёт право на ведение профессиональной деятельности',
                'Можно предъявить работодателю',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                  <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-black" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-neutral-200 bg-white p-6 text-center">
            <img
              src="/diploma.jpg"
              alt="Образец диплома о профессиональной переподготовке"
              className="mx-auto w-full max-w-md"
            />
            <p className="mt-4 text-xs text-neutral-500">Образец диплома о профессиональной переподготовке</p>
          </div>
        </div>
      </div>
    </section>
  );
}