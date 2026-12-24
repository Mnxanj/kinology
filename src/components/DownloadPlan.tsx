'use client';

import { useEffect, useState } from 'react';

type Props = {
  href: string;
  label?: string;
};

export default function DownloadPlan({ href, label }: Props) {
  const [exists, setExists] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(href, { method: 'HEAD' })
      .then((r) => setExists(r.ok))
      .catch(() => setExists(false));
  }, [href]);

  if (exists === null) {
    return (
      <div className="border border-neutral-200 bg-neutral-50 px-4 py-3 text-xs text-neutral-400">
        Проверяем файл...
      </div>
    );
  }

  if (!exists) {
    return (
      <div className="border border-neutral-200 bg-neutral-50 px-4 py-3 text-xs text-neutral-500">
        <span className="font-semibold text-black">Учебный план PDF</span> — скоро будет доступен.
        <br />
        Файл: <code className="text-neutral-600">public{href}</code>
      </div>
    );
  }

  return (
    <a
      href={href}
      download
      className="inline-flex items-center gap-2 border border-black bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-neutral-800"
    >
      <span>↓</span>
      {label || 'Скачать учебный план (PDF)'}
    </a>
  );
}