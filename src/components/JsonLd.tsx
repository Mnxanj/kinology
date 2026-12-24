const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export default function JsonLd() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Цербер — Кинологический центр',
    url: BASE_URL,
    description: 'Профессиональная переподготовка по кинологии и служебной кинологической деятельности дистанционно.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Уфа',
      addressCountry: 'RU',
    },
    telephone: '+7 (999) 000-00-00',
    email: 'info@cerber-kinology.ru',
  };

  const courses = [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'Кинология',
      description: 'Профессиональная переподготовка по кинологии (264 академических часа). Квалификация «Кинолог».',
      provider: { '@type': 'EducationalOrganization', name: 'Цербер — Кинологический центр' },
      educationalCredentialAwarded: 'Диплом о профессиональной переподготовке',
      timeRequired: 'P1M15D',
      offers: {
        '@type': 'Offer',
        price: '12900',
        priceCurrency: 'RUB',
        availability: 'https://schema.org/InStock',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'Служебная кинологическая деятельность',
      description: 'Профессиональная переподготовка по служебной кинологической деятельности (от 256 часов). Квалификация «Специалист кинологической службы».',
      provider: { '@type': 'EducationalOrganization', name: 'Цербер — Кинологический центр' },
      educationalCredentialAwarded: 'Диплом о профессиональной переподготовке',
      timeRequired: 'P1M',
      offers: {
        '@type': 'Offer',
        price: '35980',
        priceCurrency: 'RUB',
        availability: 'https://schema.org/InStock',
      },
    },
  ];

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'Как проходит обучение?', acceptedAnswer: { '@type': 'Answer', text: 'После заявки и заключения договора вы получаете доступ в личный кабинет. Материалы доступны круглосуточно.' } },
      { '@type': 'Question', name: 'Какие документы нужны для зачисления?', acceptedAnswer: { '@type': 'Answer', text: 'Паспорт, СНИЛС и документ о среднем профессиональном или высшем образовании.' } },
      { '@type': 'Question', name: 'Можно ли учиться из любого города?', acceptedAnswer: { '@type': 'Answer', text: 'Да, обучение полностью дистанционное.' } },
      { '@type': 'Question', name: 'Действует ли налоговый вычет?', acceptedAnswer: { '@type': 'Answer', text: 'Да, вы можете вернуть 13% стоимости обучения через налоговую.' } },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courses) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}