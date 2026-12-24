export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center">
            <img src="/logo.jpg" alt="Цербер — Кинологический центр" className="h-10 w-auto" />
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-neutral-500">
            <a href="/about" className="hover:text-black">О центре</a>
            <a href="/programs/kinology" className="hover:text-black">Кинология</a>
            <a href="/programs/service-kinology" className="hover:text-black">Служебная кинология</a>
            <a href="/faq" className="hover:text-black">Вопросы</a>
            <a href="/contacts" className="hover:text-black">Контакты</a>
            <a href="/privacy" className="hover:text-black">Политика конфиденциальности</a>
            <a href="/offer" className="hover:text-black">Оферта</a>
          </nav>
        </div>
        <div className="mt-6 border-t border-neutral-100 pt-6 text-xs text-neutral-500">
          © 2026 Цербер — Кинологический центр. Все права защищены.
        </div>
      </div>
    </footer>
  );
}