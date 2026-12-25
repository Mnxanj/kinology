import { teachers } from '@/data/content';

export default function Teachers() {
  return (
    <section id="teachers" className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Преподаватели</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">Специалисты, которые ведут занятия</h2>
          <p className="mt-4 text-neutral-600">Практики, работающие с поведением, дрессировкой и разведением собак.</p>
        </div>

        <div className="mt-14 grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
          {teachers.map((t) => (
            <div key={t.name} className="bg-white p-8 text-center">
              {t.photo ? (
                <img
                  src={'/teachers/' + t.photo}
                  alt={t.name}
                  className="mx-auto h-24 w-24 rounded-full object-cover border border-black"
                />
              ) : (
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-black text-2xl font-extrabold text-black">
                  {t.name.split(' ').map((w) => w[0]).join('')}
                </div>
              )}
              <h3 className="mt-5 text-lg font-bold text-black">{t.name}</h3>
              <div className="text-sm font-medium text-neutral-500">{t.role}</div>
              <p className="mt-3 text-xs leading-relaxed text-neutral-500">{t.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}