import { NextResponse } from 'next/server';

const MONTHS_RU = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMskDate(d: Date) {
  const msk = new Date(d.getTime() + 3 * 60 * 60 * 1000);
  const day = msk.getUTCDate();
  const month = MONTHS_RU[msk.getUTCMonth()];
  const year = msk.getUTCFullYear();
  const hh = String(msk.getUTCHours()).padStart(2, '0');
  const mm = String(msk.getUTCMinutes()).padStart(2, '0');
  const ss = String(msk.getUTCSeconds()).padStart(2, '0');
  return day + ' ' + month + ' ' + year + ' г., ' + hh + ':' + mm + ':' + ss + ' МСК';
}

function row(label: string, value: string) {
  return (
    '<tr>' +
    '<td style="padding:10px 14px;border-bottom:1px solid #e5e5e5;width:150px;vertical-align:top;color:#6b6b6b;font-size:13px;">' + escapeHtml(label) + '</td>' +
    '<td style="padding:10px 14px;border-bottom:1px solid #e5e5e5;color:#111;font-size:14px;">' + (value || '—') + '</td>' +
    '</tr>'
  );
}

export async function POST(req: Request) {
  console.log('[api/contact] POST received');

  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Некорректный запрос' }, { status: 400 });
    }

    // Honeypot: скрытое поле. Если заполнено — бот, молча успех.
    const honey = String(body._hp ?? '').trim();
    if (honey) {
      console.log('[api/contact] Honeypot triggered (value: "' + honey.slice(0, 40) + '") — silently accepted');
      return NextResponse.json({ ok: true });
    }

    // Временная метка: бот отправляет слишком быстро (меньше 1500 мс на странице)
    const msOnPage = Number(body._t ?? 0);
    if (msOnPage > 0 && msOnPage < 1500) {
      console.log('[api/contact] Too fast (' + msOnPage + 'ms) — likely bot, silently accepted');
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const email = String(body.email ?? '').trim();
    const program = String(body.program ?? '').trim();
    const message = String(body.message ?? '').trim();
    const consent = Boolean(body.consent);

    if (!name || !phone || !email) {
      return NextResponse.json({ error: 'Заполните имя, телефон и e-mail' }, { status: 400 });
    }
    if (!consent) {
      return NextResponse.json({ error: 'Нужно согласие на обработку персональных данных' }, { status: 400 });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: 'Некорректный e-mail' }, { status: 400 });
    }
    if (name.length > 120 || phone.length > 40 || email.length > 120 || message.length > 2000) {
      return NextResponse.json({ error: 'Слишком длинное значение' }, { status: 400 });
    }

    const host = process.env.SMTP_HOST || '';
    const port = Number(process.env.SMTP_PORT || 465);
    const user = process.env.SMTP_USER || '';
    const pass = process.env.SMTP_PASS || '';
    const to = process.env.CONTACT_EMAIL_TO || user;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    const isPlaceholder =
      !host || !user || !pass || !to ||
      pass === 'your-app-password' ||
      user.includes('your-email');

    if (isPlaceholder) {
      console.log('[api/contact] SMTP не настроен — заявка записана в консоль:');
      console.log(JSON.stringify({ name, phone, email, program, message }, null, 2));
      return NextResponse.json({
        ok: true,
        dev: true,
        note: 'SMTP не настроен — заявка записана в консоль сервера. Настройте .env.local для реальной отправки.',
      });
    }

    const now = new Date();
    const dateStr = formatMskDate(now);
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'неизвестно';
    const ua = req.headers.get('user-agent') || 'неизвестно';

    const adminHtml =
      '<div style="background:#f5f5f5;padding:24px 0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;">' +
        '<div style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #e5e5e5;">' +
          '<div style="background:#0a0a0a;padding:18px 24px;display:flex;align-items:center;gap:12px;">' +
            '' +
            '<span style="color:#fff;font-size:15px;font-weight:700;letter-spacing:.5px;">Новая заявка с сайта</span>' +
          '</div>' +
          '<div style="padding:20px 24px;">' +
            '<h1 style="margin:0 0 16px;font-size:18px;color:#111;">Новая заявка на обучение</h1>' +
            '<table style="width:100%;border-collapse:collapse;border:1px solid #e5e5e5;">' +
              row('Имя', escapeHtml(name)) +
              row('Телефон', escapeHtml(phone)) +
              row('E-mail', '<a href="mailto:' + escapeHtml(email) + '" style="color:#0a0a0a;">' + escapeHtml(email) + '</a>') +
              row('Программа', escapeHtml(program || 'не указана')) +
              row('Комментарий', escapeHtml(message || '—').replace(/\n/g, '<br />')) +
              row('Отправлено', escapeHtml(dateStr)) +
              row('IP-адрес', escapeHtml(ip)) +
              row('User-Agent', '<span style="font-size:12px;color:#6b6b6b;word-break:break-all;">' + escapeHtml(ua) + '</span>') +
            '</table>' +
            '<p style="margin:18px 0 0;font-size:12px;color:#8a8a8a;">Письмо сформировано автоматически. Ответьте на него, чтобы связаться с пользователем.</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    const adminText = [
      'Новая заявка с сайта «Цербер»',
      '---',
      'Имя: ' + name,
      'Телефон: ' + phone,
      'E-mail: ' + email,
      'Программа: ' + (program || 'не указана'),
      'Комментарий: ' + (message || '—'),
      '---',
      'Отправлено: ' + dateStr,
      'IP: ' + ip,
      'User-Agent: ' + ua,
    ].join('\n');

    const userHtml =
      '<div style="background:#f5f5f5;padding:24px 0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;">' +
        '<div style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #e5e5e5;">' +
          '<div style="background:#0a0a0a;padding:18px 24px;display:flex;align-items:center;gap:12px;">' +
            '' +
            '<span style="color:#fff;font-size:15px;font-weight:700;letter-spacing:.5px;">Цербер — Кинологический центр</span>' +
          '</div>' +
          '<div style="padding:24px;">' +
            '<h1 style="margin:0 0 12px;font-size:20px;color:#111;">Спасибо, ' + escapeHtml(name) + '!</h1>' +
            '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#333;">' +
              'Ваша заявка получена. Наш специалист свяжется с вами в течение рабочего дня, чтобы ответить на вопросы и помочь с выбором программы.' +
            '</p>' +
            '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#333;">' +
              'Вы указали программу: <strong>' + escapeHtml(program || 'не указана') + '</strong>' +
            '</p>' +
            '<table style="width:100%;border-collapse:collapse;border:1px solid #e5e5e5;margin-top:14px;">' +
              row('Имя', escapeHtml(name)) +
              row('Телефон', escapeHtml(phone)) +
              row('E-mail', escapeHtml(email)) +
              row('Программа', escapeHtml(program || 'не указана')) +
              row('Отправлено', escapeHtml(dateStr)) +
            '</table>' +
            '<p style="margin:18px 0 0;font-size:13px;line-height:1.6;color:#555;">' +
              'Если нужно срочно — позвоните нам: <strong>+7 (999) 000-00-00</strong> или напишите на <a href="mailto:info-cerber-kinology@mail.ru" style="color:#0a0a0a;">info-cerber-kinology@mail.ru</a>.' +
            '</p>' +
            '<p style="margin:20px 0 0;font-size:12px;color:#8a8a8a;">' +
              'Это автоматическое письмо, отвечать на него не нужно. С уважением, команда «Цербер».' +
            '</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    const userText = [
      'Здравствуйте, ' + name + '!',
      '',
      'Ваша заявка получена. Наш специалист свяжется с вами в течение рабочего дня.',
      'Указанная программа: ' + (program || 'не указана'),
      '',
      'Телефон: +7 (999) 000-00-00',
      'E-mail: info-cerber-kinology@mail.ru',
      '',
      'Это автоматическое письмо, отвечать на него не нужно.',
    ].join('\n');

    const nodemailerMod = await import('nodemailer');
    const nodemailer = nodemailerMod.default || nodemailerMod;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: '"Цербер — заявка с сайта" <' + user + '>',
      to,
      replyTo: email,
      subject: 'Заявка: ' + (program || 'Кинология'),
      text: adminText,
      html: adminHtml,
    });

    try {
      await transporter.sendMail({
        from: '"Цербер — Кинологический центр" <' + user + '>',
        to: email,
        subject: 'Заявка получена — Цербер, Кинологический центр',
        text: userText,
        html: userHtml,
      });
    } catch (e) {
      console.warn('[api/contact] Автоответ не отправлен:', e);
    }

    console.log('[api/contact] Email sent successfully (admin + autoreply)');
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[api/contact] Error:', err);
    return NextResponse.json(
      { error: 'Не удалось отправить заявку. Попробуйте позже или напишите на info-cerber-kinology@mail.ru.' },
      { status: 500 }
    );
  }
}