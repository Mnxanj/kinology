import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Контакты',
  description: 'Свяжитесь с кинологическим центром «Цербер» — консультации по программам, документам и рассрочке.',
};

export default function ContactsPage() {
  return (
    <main className="min-h-screen bg-white text-stone-900">
      <section className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Контакты</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">Свяжитесь с нами</h1>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-600">
            Позвоните, напишите на почту или оставьте заявку в форме ниже — ответим в течение рабочего дня.
          </p>
        </div>
      </section>
      <ContactForm />
    </main>
  );
}