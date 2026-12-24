import Hero from '@/components/Hero';
import About from '@/components/About';
import Programs from '@/components/Programs';
import ProgramQuiz from '@/components/ProgramQuiz';
import Pricing from '@/components/Pricing';
import Process from '@/components/Process';
import Teachers from '@/components/Teachers';
import Reviews from '@/components/Reviews';
import Diploma from '@/components/Diploma';
import Faq from '@/components/Faq';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-stone-900">
      <JsonLd />
      <Hero />
      <About />
      <Programs />
      <ProgramQuiz />
      <Pricing />
      <Process />
      <Teachers />
      <Reviews />
      <Diploma />
      <Faq />
      <ContactForm />
    </main>
  );
}