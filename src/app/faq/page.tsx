import type { Metadata } from 'next';
import Faq from '@/components/Faq';

export const metadata: Metadata = {
  title: 'Частые вопросы',
  description: 'Ответы на частые вопросы о дистанционном обучении кинологии в центре «Цербер»: документы, сроки, рассрочка, налоговый вычет.',
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-white text-stone-900">
      <Faq />
    </main>
  );
}