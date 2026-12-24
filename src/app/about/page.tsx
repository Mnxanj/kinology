import type { Metadata } from 'next';
import About from '@/components/About';
import Process from '@/components/Process';
import Teachers from '@/components/Teachers';
import Diploma from '@/components/Diploma';

export const metadata: Metadata = {
  title: 'О центре',
  description: 'Кинологический центр «Цербер» — дистанционная профессиональная переподготовка по кинологии и служебной кинологической деятельности.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-stone-900">
      <About />
      <Process />
      <Teachers />
      <Diploma />
    </main>
  );
}