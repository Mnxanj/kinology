'use client';

import { useState } from 'react';

type Question = {
  id: number;
  title: string;
  options: { label: string; value: string }[];
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    title: 'Какой у вас опыт с собаками?',
    options: [
      { label: 'Только начинаю', value: 'none' },
      { label: 'Есть собака, базовые знания', value: 'basic' },
      { label: 'Работаю с собаками', value: 'pro' },
    ],
  },
  {
    id: 2,
    title: 'Какая цель обучения?',
    options: [
      { label: 'Для себя, общее развитие', value: 'self' },
      { label: 'Работа в питомнике или клубе', value: 'work' },
      { label: 'Служба, силовые структуры', value: 'service' },
    ],
  },
  {
    id: 3,
    title: 'Сколько времени готовы учиться?',
    options: [
      { label: '1 месяц — быстро', value: 'fast' },
      { label: '1,5 месяца — спокойно', value: 'normal' },
      { label: 'Не важно', value: 'any' },
    ],
  },
  {
    id: 4,
    title: 'Нужна ли работа с преподавателем?',
    options: [
      { label: 'Да, хочу разбор заданий', value: 'teacher' },
      { label: 'Нет, разберусь сам', value: 'solo' },
    ],
  },
];

type Recommendation = {
  program: string;
  programUrl: string;
  tariff: string | null;
  price: string;
  note: string;
};

function recommend(answers: Record<number, string>): Recommendation {
  const goal = answers[2] || '';
  const exp = answers[1] || '';
  const needsTeacher = answers[4] === 'teacher';
  const isService = goal === 'service' || goal === 'work' || exp === 'pro';

  if (isService) {
    if (needsTeacher) {
      return {
        program: 'Служебная кинологическая деятельность',
        programUrl: '/programs/service-kinology',
        tariff: 'Продвинутый',
        price: 'от 60 980 ₽',
        note: 'Поддержка преподавателя, 6 занятий в мини-группе, разбор кейсов, документы за 5 рабочих дней.',
      };
    }
    return {
      program: 'Служебная кинологическая деятельность',
      programUrl: '/programs/service-kinology',
      tariff: 'Базовый',
      price: 'от 40 990 ₽',
      note: 'Самостоятельный формат: видеолекции, задания, документы за 30 рабочих дней, регистрация в ФИС ФРДО.',
    };
  }

  return {
    program: 'Кинология',
    programUrl: '/programs/kinology',
    tariff: null,
    price: 'от 12 900 ₽',
    note: 'Классическая программа: 264 академических часа, 1,5 месяца, диплом и запись в ФИС ФРДО.',
  };
}

export default function ProgramQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);

  const total = QUESTIONS.length;
  const q = QUESTIONS[step];

  function choose(value: string) {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setDone(false);
  }

  function back() {
    if (step > 0) setStep(step - 1);
  }

  const rec = done ? recommend(answers) : null;

  return (
    <section id="quiz" className="py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Подбор программы</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            Какая программа мне подходит?
          </h2>
          <p className="mt-4 text-neutral-600">
            Ответьте на 4 вопроса — мы подскажем, какое направление и тариф выбрать.
          </p>
        </div>

        <div className="mt-10 border border-neutral-200 bg-white p-8">
          {!done && (
            <>
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span>Вопрос {step + 1} из {total}</span>
                <span>Шаг {step + 1} / {total}</span>
              </div>
              <div className="mt-2 h-1 w-full bg-neutral-200">
                <div
                  className="h-1 bg-black transition-all"
                  style={{ width: Math.round(((step + 1) / total) * 100) + '%' }}
                />
              </div>

              <h3 className="mt-6 text-lg font-bold text-black">{q.title}</h3>

              <div className="mt-5 space-y-2">
                {q.options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => choose(opt.value)}
                    className="block w-full border border-neutral-300 bg-white px-4 py-3 text-left text-sm font-medium text-black transition hover:border-black hover:bg-neutral-50"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {step > 0 && (
                <button
                  type="button"
                  onClick={back}
                  className="mt-5 text-xs font-semibold text-neutral-500 underline hover:text-black"
                >
                  ← Назад
                </button>
              )}
            </>
          )}

          {done && rec && (
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                Рекомендация
              </div>
              <h3 className="mt-2 text-2xl font-extrabold text-black">{rec.program}</h3>
              {rec.tariff && (
                <div className="mt-1 text-sm text-neutral-600">Тариф: {rec.tariff}</div>
              )}
              <div className="mt-3 text-lg font-bold text-black">{rec.price}</div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">{rec.note}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={rec.programUrl}
                  className="bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-neutral-800"
                >
                  Подробнее о программе
                </a>
                <a
                  href="#contact"
                  className="border border-black px-5 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white"
                >
                  Оставить заявку
                </a>
                <button
                  type="button"
                  onClick={restart}
                  className="text-sm font-semibold text-neutral-500 underline hover:text-black"
                >
                  Пройти ещё раз
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}